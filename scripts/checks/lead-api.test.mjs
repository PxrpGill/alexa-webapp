import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { test } from 'node:test';

import { SRC } from './alias-hook.mjs';

test('POST заявок отклоняет ошибки API и допускает ручную повторную отправку', async (t) => {
    const received = [];
    let status = 503;
    const server = createServer(async (req, res) => {
        let body = '';
        for await (const chunk of req) body += chunk;
        received.push({
            url: req.url,
            method: req.method,
            body: JSON.parse(body),
        });
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'fixture' }));
    }).listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => server.close());
    process.env.API_URL = `http://127.0.0.1:${server.address().port}`;

    const { postAppointmentForm } = await import(
        `${SRC}/shared/api/post-apponitment-form.ts`
    );
    const { postConsultationForm } = await import(
        `${SRC}/shared/api/post-consultation-form.ts`
    );
    const { postDMSForm } = await import(`${SRC}/shared/api/post-dms-form.ts`);

    const { requestToPromotion } = await import(`${SRC}/entities/promotion/api/request-to-promotion.ts`);

    const body = {
        patient_name: 'Иван Иванов',
        patient_phone: '+79991234567',
        page_url: '/volkova',
        branch_slug: 'volkova',
        is_ad_agreement: false,
        is_privacy_agreement: true,
        context: { title: 'Пародонтология', source: 'cta' },
    };

    for (const [endpoint, post] of [
        ['appointments', postAppointmentForm],
        ['consultation', postConsultationForm],
        ['dms', postDMSForm],
        ['promotions/request', requestToPromotion],
    ]) {
        await t.test(endpoint, async () => {
            received.length = 0;
            status = 503;
            await assert.rejects(post(body), { status: 503 });
            status = 422;
            await assert.rejects(post(body), { status: 422 });
            status = 201;
            assert.deepEqual(await post(body), { message: 'fixture' });
            assert.deepEqual(
                received,
                Array.from({ length: 3 }, () => ({
                    url: `/api/v1/${endpoint}`,
                    method: 'POST',
                    body,
                }))
            );
        });
    }
});
