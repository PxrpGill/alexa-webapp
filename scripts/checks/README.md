# Проверки SEO-слоя

Модульные проверки и локальный тестовый API работают на Node.js 24.

```bash
node --test scripts/checks/*.test.mjs

# В отдельном терминале
pnpm -C src build
pnpm -C src start

# Проверка оригинальных HTML-ответов и сверка sitemap с API
BASE_URL=http://127.0.0.1:3000 API_BASE_URL=http://127.0.0.1:8000 node scripts/check-metadata.mjs

# Lighthouse на production-сборке
BASE_URL=http://127.0.0.1:3000 node scripts/lighthouse.mjs
```

`NEXT_PUBLIC_SITE_URL` при проверке HTML должен совпадать со значением, использованным при сборке, если оно отличается от значения по умолчанию.

Для проверки нескольких страниц блога запустите `node scripts/checks/seo-api-fixture.mjs 3110`. Соберите и запустите приложение с `API_URL=http://127.0.0.1:3110` и `NEXT_PUBLIC_API_URL=http://127.0.0.1:3110`, укажите тот же адрес в `API_BASE_URL` для `check-metadata.mjs`. Фикстура поддерживает переключение HTTP 503 для второй страницы блога сигналом SIGUSR2, чтобы проверить поведение при ревалидации. Модульная проверка ожидает отклонения неполной генерации sitemap при сбое API.

## Проверки Lead Context

HTTP-тесты заявок входят в общий прогон `node --test scripts/checks/*.test.mjs`.
Для браузерных сценариев используйте production-сборку с локальной API-фикстурой из примера выше и установленный Chrome:

```bash
BASE_URL=http://127.0.0.1:3000 node --test scripts/checks/lead-context.browser.mjs
```

Скрипт сам запускает headless Chrome через зависимости Lighthouse. Если Chrome установлен по нестандартному пути, задайте `CHROME_PATH`. Ответы на POST-запросы форм подменяются в браузере.
