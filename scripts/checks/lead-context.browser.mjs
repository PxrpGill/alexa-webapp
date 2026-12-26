import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

const requireFromApp = createRequire(
    new URL('../../src/package.json', import.meta.url)
);
const { connect } = createRequire(requireFromApp.resolve('lighthouse'))(
    'puppeteer-core'
);
const { launch } = await import(
    pathToFileURL(requireFromApp.resolve('chrome-launcher')).href
);
const base = new URL(process.env.BASE_URL ?? 'http://127.0.0.1:3000').origin;
const modal = 'dialog:not([inert])';
const inline = '#appointment';
const ortho = '/landyshevaya/ortodontiya-vz';

test('Lead Context в production-сборке', async (t) => {
    const chrome = await launch({
        chromePath: process.env.CHROME_PATH,
        chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'],
    });
    t.after(() => chrome.kill());
    const browser = await connect({
        browserURL: `http://127.0.0.1:${chrome.port}`,
    });
    t.after(() => browser.disconnect());
    const sent = [];
    let reply = async () => 200;
    const intercept = async (request) => {
        const { origin, pathname } = new URL(request.url());
        if (!/^\/api\/v1\/(appointments|consultation|dms)$/.test(pathname)) {
            return origin === base ? request.continue() : request.abort();
        }
        let status = 200;
        if (request.method() === 'POST') {
            sent.push({
                pathname,
                body: JSON.parse(await request.fetchPostData()),
            });
            status = await reply();
        }
        return request.respond({
            status,
            headers: {
                'access-control-allow-origin': base,
                'access-control-allow-methods': 'POST, OPTIONS',
                'access-control-allow-headers': 'content-type',
            },
            contentType: 'application/json',
            body: JSON.stringify({ message: 'fixture' }),
        });
    };
    const preparePage = async (page) => {
        await page.setViewport({ width: 1440, height: 900 });
        await page.setRequestInterception(true);
        page.on('request', intercept);
        return page;
    };
    let page = await preparePage(await browser.newPage());

    const visit = async (path) => {
        await page.goto(base + path, { waitUntil: 'networkidle2' });
    };
    const card = (title) =>
        page.evaluate((text) => {
            const heading = [
                ...document.querySelectorAll('article :is(h2,h3,h4,strong)'),
            ].find(
                (node) => node.textContent.replace(/\s+/g, ' ').trim() === text
            );
            const button = heading?.closest('article').querySelector('button');
            if (!button) throw new Error(`Нет кнопки карточки: ${text}`);
            button.click();
        }, title);
    const header = () =>
        page.evaluate(() => {
            [...document.querySelectorAll('header button')]
                .find((b) => b.innerText === 'Записаться')
                .click();
        });
    const closeModal = () =>
        page.$eval(`${modal} button[aria-label="Закрыть"]`, (button) =>
            button.click()
        );
    const selected = (scope, title) =>
        page.waitForFunction(
            (selector, expected) =>
                [...document.querySelectorAll(`${selector} p`)].some(
                    (el) =>
                        el.textContent.trim() ===
                        `Выбранная услуга: ${expected}`
                ),
            {},
            scope,
            title
        );
    const success = (scope, visible) =>
        page.waitForFunction(
            (selector, expected) =>
                [...document.querySelectorAll(`${selector} p`)].some(
                    (el) =>
                        el.textContent.trim() ===
                            'Заявка успешно отправлена!' &&
                        getComputedStyle(el).visibility === 'visible'
                ) === expected,
            {},
            scope,
            visible
        );
    const values = (scope) =>
        page.$eval(`${scope} form`, (form) => [
            form.elements.patient_name.value,
            form.elements.patient_phone.value,
            form.elements.is_privacy_agreement.checked,
        ]);
    const fill = async (scope, acceptPrivacy = true) => {
        await page.waitForSelector(`${scope} form`);
        await page.$eval(
            `${scope} form`,
            (form, accept) => {
                const set = Object.getOwnPropertyDescriptor(
                    HTMLInputElement.prototype,
                    'value'
                ).set;
                for (const [name, value] of [
                    ['patient_name', 'Иван Иванов'],
                    ['patient_phone', '+79991234567'],
                ]) {
                    const input = form.elements[name];
                    set.call(input, value);
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                }
                if (accept && !form.elements.is_privacy_agreement.checked)
                    form.elements.is_privacy_agreement.click();
            },
            acceptPrivacy
        );
        if (acceptPrivacy) {
            await page.waitForSelector(
                `${scope} button[type="submit"]:enabled`
            );
        }
    };
    const send = (scope, times = 1) =>
        page.$eval(
            `${scope} form`,
            (form, count) => {
                for (let i = 0; i < count; i++) form.requestSubmit();
            },
            times
        );
    const latest = (endpoint) => {
        assert.equal(sent.at(-1)?.pathname, `/api/v1/${endpoint}`);
        return sent.at(-1).body;
    };

    for (const [endpoint, scope, open] of [
        [
            'appointments',
            modal,
            async () => {
                await visit('/volkova');
                await header();
            },
        ],
        [
            'consultation',
            modal,
            async () => {
                await visit(ortho);
                await card('Консультация ортодонта');
            },
        ],
        [
            'dms',
            modal,
            async () => {
                await visit('/dms');
                await card('Узнайте, какие услуги входят именно в ваш полис!');
            },
        ],
        ['appointments', inline, () => visit('/volkova')],
    ]) {
        await t.test(
            `${endpoint} ${scope}: ошибка, блокировка дублей и ручный повтор`,
            async () => {
                await open();
                await fill(scope);
                const entered = await values(scope);
                const before = sent.length;
                const failure = Promise.withResolvers();
                reply = () => failure.promise;
                await send(scope, 2);
                await page.waitForSelector(
                    `${scope} button[type="submit"]:disabled`
                );
                await send(scope);
                failure.resolve(503);
                await page.waitForSelector(`${scope} [role="alert"]`, {
                    visible: true,
                });
                await success(scope, false);
                assert.deepEqual(await values(scope), entered);
                assert.equal(sent.length, before + 1);
                const failed = latest(endpoint);

                reply = async () => 200;
                await send(scope);
                await success(scope, true);
                assert.equal(sent.length, before + 2);
                assert.deepEqual(latest(endpoint), failed);
            }
        );
    }

    await t.test(
        'быстрое повторное открытие из другой карточки очищает ошибку и заменяет контекст',
        async () => {
            await visit(ortho);
            await card('Консультация ортодонта');
            await fill(modal);
            reply = async () => 422;
            await send(modal);
            await page.waitForSelector(`${modal} [role="alert"]`, {
                visible: true,
            });
            await closeModal();
            await card('Антропометрические исследования');
            await selected(modal, 'Антропометрические исследования');
            assert.equal(await page.$(`${modal} [role="alert"]`), null);
            assert.equal((await values(modal))[0], '');
            await fill(modal);
            reply = async () => 200;
            await send(modal);
            await success(modal, true);
            assert.equal(
                latest('consultation').context.title,
                'Антропометрические исследования'
            );

            await closeModal();
            await card('Консультация ортодонта');
            await fill(modal);
            const oldRequest = Promise.withResolvers();
            reply = () => oldRequest.promise;
            const response = page.waitForResponse(
                (response) =>
                    response.url().endsWith('/api/v1/consultation') &&
                    response.request().method() === 'POST'
            );
            await send(modal);
            await page.waitForSelector(
                `${modal} button[type="submit"]:disabled`
            );
            await closeModal();
            await card('Антропометрические исследования');
            oldRequest.resolve(200);
            await response;
            await page.waitForNetworkIdle({ idleTime: 150 });
            await selected(modal, 'Антропометрические исследования');
            await success(modal, false);
        }
    );

    const anchor = (...titles) =>
        page.evaluate((names) => {
            for (const name of names) {
                const heading = [
                    ...document.querySelectorAll('article h3'),
                ].find((el) => el.textContent === name);
                heading
                    .closest('article')
                    .querySelector('a[href="#appointment"]')
                    .click();
            }
        }, titles);
    const hasInlineContext = () =>
        page.$eval(inline, (section) =>
            section.innerText.includes('Выбранная услуга:')
        );
    await t.test(
        'прерванная прокрутка не связывает последующую заявку с карточкой',
        async () => {
            await visit('/volkova');
            await page.evaluate(() => window.scrollTo(0, 0));
            await anchor('Пародонтология');
            await page.waitForFunction(
                () =>
                    scrollY > 0 &&
                    document
                        .getElementById('appointment')
                        .getBoundingClientRect().top > innerHeight
            );
            await page.mouse.wheel({ deltaY: -120 });
            await page.evaluate(() =>
                window.scrollTo({ top: 0, behavior: 'instant' })
            );
            await page.evaluate(() =>
                document.getElementById('appointment').scrollIntoView()
            );
            await page.waitForFunction(
                () =>
                    document
                        .getElementById('appointment')
                        .getBoundingClientRect().top < innerHeight
            );
            await fill(inline);
            assert.equal(await hasInlineContext(), false);
            await send(inline);
            await success(inline, true);
            assert.equal(latest('appointments').context.source, 'inline_form');
        }
    );

    await t.test(
        'последняя карточка побеждает, контекст очищается после успеха и смены страницы',
        async () => {
            await visit('/volkova');
            await anchor('Пародонтология', 'Профессиональная гигиена');
            await selected(inline, 'Профессиональная гигиена');
            await fill(inline);
            await send(inline);
            await success(inline, true);
            assert.deepEqual(latest('appointments').context, {
                title: 'Профессиональная гигиена',
                source: 'cta',
            });
            assert.equal(await hasInlineContext(), false);

            await visit('/volkova');
            await anchor('Пародонтология');
            await selected(inline, 'Пародонтология');
            await page.evaluate(() =>
                history.pushState(null, '', '/volkova/test-route')
            );
            await page.waitForFunction(
                () =>
                    !document
                        .getElementById('appointment')
                        .innerText.includes('Выбранная услуга:')
            );
        }
    );

    await t.test(
        'ДМС: видимые подписи согласий соответствуют полям payload',
        async () => {
            reply = async () => 200;
            await page.close();
            const context = await browser.createBrowserContext();
            page = await preparePage(await context.newPage());
            await visit('/dms');
            const open = () =>
                card('Узнайте, какие услуги входят именно в ваш полис!');
            const toggleConsent = (text) =>
                page.$eval(
                    `${modal} form`,
                    (form, labelText) => {
                        const label = [...form.querySelectorAll('label')].find(
                            (item) =>
                                item.textContent
                                    .replace(/\s+/g, ' ')
                                    .includes(labelText)
                        );
                        if (!label?.control)
                            throw new Error(`Нет согласия: ${labelText}`);
                        label.control.click();
                        return label.control.name;
                    },
                    text
                );

            const privacy = 'обработкой персональных данных';
            const ads = 'Согласие на получение рассылки';
            const submitButton = `${modal} button[type="submit"]`;

            await open();
            await fill(modal, false);
            assert.equal(await toggleConsent(privacy), 'is_privacy_agreement');
            await page.waitForSelector(`${submitButton}:enabled`);
            await send(modal);
            await success(modal, true);
            assert.equal(latest('dms').is_privacy_agreement, true);
            assert.equal(latest('dms').is_ad_agreement, false);

            await closeModal();
            await page.waitForSelector(modal, { hidden: true });
            await open();
            await fill(modal, false);
            assert.equal(await toggleConsent(ads), 'is_ad_agreement');
            assert.equal(
                await page.$eval(submitButton, (button) => button.disabled),
                true
            );
            await toggleConsent(privacy);
            await page.waitForSelector(`${submitButton}:enabled`);
            await send(modal);
            await success(modal, true);
            assert.equal(latest('dms').is_privacy_agreement, true);
            assert.equal(latest('dms').is_ad_agreement, true);
        }
    );
});
