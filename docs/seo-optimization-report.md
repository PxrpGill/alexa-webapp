# Отчёт о технической SEO-оптимизации alexa-webapp

## Что исправлено

- Sitemap получал только первые шесть статей, пропускал акции, содержал удалённый маршрут и указывал время генерации как дату изменения каждой страницы. Теперь сборщик обходит все страницы API, включая опубликованные вакансии по категориям и действующие акции, проверяет slug и исключает дубликаты. 404 удалённой страницы `/raspisanievrachej` сохранён по решению заказчика.
- `/letter` больше не блокируется в robots.txt. HTTP-ответ страницы по-прежнему содержит `noindex, follow`, а URL исключён из sitemap. Запрет на обход относится к `/api/`.
- Общий генератор метаданных теперь задаёт согласованные canonical и `og:url` для статических страниц, статей, акций, вакансий и страниц списка блога. Заголовки динамических записей сохраняются целиком. HTML-сущности декодируются HTML-парсером, описания и география уточнены по материалам сайта. Для OG используется постер записи либо существующая брендовая картинка.
- Блог отдаёт выбранную страницу в исходном HTML. Компактные ссылки «Назад» и «Далее» работают без JavaScript. Кнопка «Загрузить ещё» продолжает выдачу с текущей страницы. Параметр `page=1` перенаправляется с HTTP 308, а невалидные номера и номера за пределами списка возвращают 404. Запросы списка блога и блока на главной используют отдельные ключи React Query.
- Исправлены H1 на главной, странице Волкова и в статьях. Существующий содержательный H1 из CMS сохраняется. Исправлены пропуски уровней заголовков, названия ссылок карточек и семантика меню и ссылок филиалов. CSS-классы типографики сохранены. Для первого слайда используется один адаптивный постер с высоким приоритетом загрузки. У проверенных фотографий врачей и оборудования есть содержательные `alt`.
- Структурированные данные включают клинику и филиалы с устойчивыми `@id`, `WebSite`, `BreadcrumbList`, `Service`, `Article` и `Person`. Видимые крошки и JSON-LD рендерятся из одного серверного списка. Контакты и часы работы филиалов берутся из общего источника. JSON-LD сериализуется через `toJsonLd()`.

## Архитектурные решения и ограничения данных

- Sitemap ревалидируется каждые 15 минут. Этот интервал короче общего часового истечения кеша Next.js и даёт время для фоновой ревалидации. Любой сбой обязательной выборки прерывает обновление карты. ISR детальных страниц сохранён. HTML списка блога рендерится по запросу, данные страницы ревалидируются каждые 60 секунд.
- Текущий API не отдаёт подтверждённые даты изменения для динамических записей. `lastModified` опущен. Для статьи `publishDate` переносится в `datePublished`. Автор и дата изменения публикуются только при наличии данных. `JobPosting` отсутствует, поскольку API вакансий не отдаёт дату публикации.
- Для одного постера статьи локальный API вернул `application/octet-stream`. Проверка подтвердила содержимое WebP, в метаданных указан `og:image:type=image/webp`. HTTP-заголовок остаётся особенностью ответа API.
- Добавлен `parse5` для точной обработки HTML CMS и проверок SSR. `lighthouse` и `chrome-launcher` установлены как зависимости разработки. Публичные маршруты услуг и врачей не расширены.

## Проверки

| Проверка | Результат |
| --- | --- |
| Production build и `tsc --noEmit` | Успешно |
| Модульные SEO-проверки | 14 пройдены |
| SSR и sitemap с локальным API | 39 страниц проверены, 38 canonical URL в sitemap |
| SSR и sitemap с фикстурным API | 53 страницы, 50 URL в sitemap, подтверждены страницы блога 2 и 3 |
| Восстановление ISR | После HTTP 503 со второй страницы API сервер вернул прежний XML с HTTP 200 и пометкой STALE. После восстановления API sitemap включил новую статью |
| Сценарии Chrome | Подтверждены клиентская догрузка без повторов, переходы по страницам блога, загрузка блока на главной, открытие меню, переключение филиала с сохранением cookie и открытие и закрытие формы записи |
| Сравнение первых экранов в Chrome | Главная, Волкова, блог и врачи сравнивались при ширине 390 и 1440. Семь пар совпали при пороге сравнения 15 из 255 на канал. На десктопной странице Волкова различались 0,08% пикселей |
| `pnpm lint` | 118 ошибок против 121 на исходном HEAD. При сверке диагностик по файлу и правилу новых ошибок не найдено |
| Stylelint изменённых CSS-файлов | 15 ошибок на исходной и итоговой версиях |

В браузерных сценариях формы открывались и закрывались без отправки данных. На контрольных изображениях главной загружался один приоритетный постер с правильным мобильным или десктопным источником.

## Lighthouse до и после

Один запуск на маршрут, мобильный профиль Lighthouse 13.9.1 и Chrome Dev. Исходная и итоговая версии собраны в production-режиме против одного локального API. Колебания Performance в одиночных запусках возможны.

| Маршрут | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| `/` | 80 → 100 | 91 → 96 | 100 → 100 | 100 → 100 |
| `/volkova` | 100 → 100 | 91 → 96 | 77 → 77 | 100 → 100 |
| `/vrachi` | 94 → 92 | 94 → 96 | 100 → 100 | 100 → 100 |
| `/akcii` | 100 → 100 | 94 → 96 | 100 → 100 | 100 → 100 |
| `/blog` | 95 → 96 | 90 → 96 | 96 → 100 | 100 → 100 |

На трёх проверенных деталях блога, акции и вакансии итоговый SEO равен 100. У `/letter` SEO 66 из-за запланированного `noindex`. Эта оценка пропускается при проверке порога. Итоговый запуск вернул ненулевой код из-за Best Practices 77 на `/volkova`. Lighthouse больше не отмечает пропуски уровней заголовков и ссылки без доступного названия на сопоставимых страницах. Замечания о контрасте и размере ресурсов остаются.

## Изменённые файлы

`A` отмечает добавленные файлы, `M` обновлённые, `D` удалённые.

<details>
<summary>Полный список файлов</summary>

```text
A  docs/seo-optimization-report.md
M  scripts/check-metadata.mjs
M  scripts/checks/README.md
M  scripts/checks/build-metadata.test.mjs
M  scripts/checks/normalize-meta-text.test.mjs
A  scripts/checks/public-api.mjs
A  scripts/checks/routes.test.mjs
A  scripts/checks/seo-api-fixture.mjs
M  scripts/checks/sitemap.test.mjs
M  scripts/lighthouse.mjs
M  scripts/routes.mjs
M  src/app/(home)/page.tsx
M  src/app/akcii/[slug]/page.tsx
M  src/app/akcii/page.tsx
M  src/app/blog/[slug]/page.tsx
M  src/app/blog/page.tsx
M  src/app/dms/page.tsx
M  src/app/dokumenty-i-licenzii/page.tsx
M  src/app/error.tsx
M  src/app/landyshevaya/detskaya-hirurgiya/page.tsx
M  src/app/landyshevaya/detskaya-terapiya/page.tsx
M  src/app/landyshevaya/gigiena-i-profilaktika-vz/page.tsx
M  src/app/landyshevaya/gigiena-i-profilaktika/page.tsx
M  src/app/landyshevaya/gnatologiya/page.tsx
M  src/app/landyshevaya/hirurgiya-i-implantaciya/page.tsx
M  src/app/landyshevaya/konsultaciya-detskogo-stomatologa/page.tsx
M  src/app/landyshevaya/konsultaciya-stomatologa/page.tsx
M  src/app/landyshevaya/lechenie-vo-sne-vz/page.tsx
M  src/app/landyshevaya/lechenie-vo-sne/page.tsx
M  src/app/landyshevaya/ortodontiya-vz/page.tsx
M  src/app/landyshevaya/ortodontiya/page.tsx
M  src/app/landyshevaya/ortopediya-vz/page.tsx
M  src/app/landyshevaya/parodontologiya/page.tsx
M  src/app/landyshevaya/terapiya-vz/page.tsx
M  src/app/layout.tsx
M  src/app/letter/page.tsx
M  src/app/nadzornye-organy/page.tsx
M  src/app/nalogovyjvychet/page.tsx
M  src/app/not-found.tsx
M  src/app/o-klinike/page.tsx
M  src/app/og/route.tsx
M  src/app/pacientu/page.tsx
M  src/app/personal-data/page.tsx
M  src/app/pravilaokazaniyamedicinskihuslug/page.tsx
M  src/app/pravilavneseniyaoplatyzamedicinskieuslugi/page.tsx
M  src/app/price/page.tsx
M  src/app/privacy/page.tsx
M  src/app/rekvizity/page.tsx
M  src/app/robots.ts
M  src/app/sitemap.ts
M  src/app/vakansii/[slug]/page.tsx
M  src/app/vakansii/page.tsx
M  src/app/volkova/page.tsx
M  src/app/vrachi/page.tsx
M  src/entities/annual-care/ui/annual-care-card/index.tsx
M  src/entities/employee/ui/employee-card/index.tsx
M  src/entities/news/api/get-all-news.ts
A  src/entities/news/api/get-all-published-news.ts
M  src/entities/news/hooks/use-get-all-news.ts
M  src/entities/news/types/news-card.types.ts
M  src/entities/news/ui/news-card/index.module.css
M  src/entities/news/ui/news-card/index.tsx
A  src/entities/promotion/api/get-indexable-promotions.ts
M  src/entities/promotion/ui/promotion-card/index.tsx
M  src/entities/vacancies/api/get-all-vacancies.ts
M  src/entities/vacancies/api/get-vacancies-by-category.ts
M  src/entities/vacancies/ui/vacancy-card/index.tsx
M  src/features/appointment-modal/ui/modal-title-block/index.tsx
M  src/features/appointment-modal/ui/success-form/index.tsx
M  src/features/appointment-scheduling-section/ui/success-form/index.tsx
M  src/features/change-branch/index.module.css
M  src/features/change-branch/index.tsx
M  src/features/consultation-modal/ui/modal-title-block/index.tsx
M  src/features/consultation-modal/ui/success-form/index.tsx
M  src/features/dms-modal/ui/modal-title-block/index.tsx
M  src/features/dms-modal/ui/success-form/index.tsx
M  src/features/promotion-modal/ui/modal-title-block/index.tsx
M  src/features/promotion-modal/ui/success-form/index.tsx
M  src/features/promotion-request-section/ui/success-form/index.tsx
M  src/features/saitable-vacancy-section/ui/success-form/index.tsx
M  src/package.json
M  src/pnpm-lock.yaml
A  src/shared/config/blog-pagination.ts
A  src/shared/config/clinic-contacts.ts
M  src/shared/config/global-constants.constants.ts
A  src/shared/config/seo/article-json-ld.ts
A  src/shared/config/seo/breadcrumb-names.ts
A  src/shared/config/seo/breadcrumbs.ts
M  src/shared/config/seo/organization.ts
M  src/shared/config/seo/page-meta.constants.ts
A  src/shared/config/seo/people-json-ld.ts
M  src/shared/config/seo/seo.constants.ts
A  src/shared/config/seo/service-json-ld.ts
M  src/shared/config/seo/types/index.ts
M  src/shared/config/site-navigation.ts
M  src/shared/helpers/build-metadata.ts
A  src/shared/helpers/canonical-url.ts
A  src/shared/helpers/html-content.ts
A  src/shared/helpers/is-route-slug.ts
A  src/shared/helpers/iso-date.ts
M  src/shared/helpers/normalize-meta-text.ts
A  src/shared/helpers/seo-image.ts
M  src/shared/ui/accordion/index.tsx
M  src/shared/ui/document-card/index.tsx
M  src/shared/ui/factoid-card/index.tsx
A  src/shared/ui/json-ld/index.tsx
M  src/shared/ui/picture/index.tsx
M  src/shared/ui/price-card/index.tsx
M  src/views/about-us-page/models/about-us.constants.ts
M  src/views/blog-page/index.module.css
M  src/views/blog-page/index.tsx
M  src/views/blog-page/types/blog-page.types.ts
M  src/views/detail-promotion-page/ui/promotion-hero/index.tsx
M  src/views/detail-promotion-page/ui/requirement-block/index.tsx
M  src/views/detail-vacancy-page/ui/vacancy-requirements/requirement-block/index.tsx
M  src/views/detail-vacancy-page/ui/vacancy-responsibilites/index.tsx
M  src/views/details-page/models/details-page.constants.ts
M  src/views/home-page/models/home-page.constants.ts
M  src/views/rules-for-the-provision-of-medical-services-page/ui/rules-for-the-provision/index.tsx
M  src/views/single-blog-page/index.module.css
M  src/views/single-blog-page/index.tsx
M  src/views/vacancies-page/ui/vacancies-magazine/section-header/index.tsx
M  src/views/volkovo-page/index.tsx
M  src/views/volkovo-page/ui/volkovo-hero/index.module.css
M  src/views/volkovo-page/ui/volkovo-hero/index.tsx
M  src/widgets/certificates-section/ui/section-header/index.tsx
M  src/widgets/company-stats-section/ui/company-stats-card/index.tsx
M  src/widgets/cost-of-services/ui/cost-of-services-card/index.tsx
M  src/widgets/diagnostic-process-section/ui/diagnostic-card/index.tsx
M  src/widgets/hero-slider-section/ui/hero-slide/index.module.css
M  src/widgets/hero-slider-section/ui/hero-slide/index.tsx
M  src/widgets/hero/index.tsx
M  src/widgets/layout/index.tsx
D  src/widgets/layout/models/bread-crumbs.constants.ts
A  src/widgets/layout/models/breadcrumb-context.ts
M  src/widgets/layout/models/header.constants.ts
M  src/widgets/layout/ui/footer/footer-nav-list/index.tsx
M  src/widgets/layout/ui/header/bread-crumbs/index.tsx
M  src/widgets/layout/ui/header/index.module.css
M  src/widgets/layout/ui/menu/index.tsx
A  src/widgets/layout/ui/page-chrome/index.tsx
A  src/widgets/layout/ui/page-frame/index.tsx
M  src/widgets/mock-tabs-section/ui/section-content/index.tsx
M  src/widgets/our-people-section/index.tsx
M  src/widgets/parent-news-section/index.tsx
M  src/widgets/parent-news-section/types/parent-news-section.types.ts
M  src/widgets/promo-section/ui/promo-card/index.tsx
M  src/widgets/quadro-section/index.tsx
M  src/widgets/quadro-section/types/quadro-section.types.ts
M  src/widgets/quadro-section/ui/section-header/card/index.tsx
M  src/widgets/quadro-section/ui/section-header/index.tsx
M  src/widgets/solutions-section/ui/solution-card/index.tsx
M  src/widgets/supervisory-authorities-section/ui/supervisory-card/index.tsx
M  src/widgets/title-description-slider/index.tsx
M  src/widgets/title-description-slider/ui/text-block/index.tsx
M  src/widgets/yandex-map/ui/info-card/index.tsx
```

</details>
