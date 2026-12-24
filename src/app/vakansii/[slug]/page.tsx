import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import { getAllVacancyCards } from '@/entities/vacancies/api/get-all-vacancies';
import { getDetailVacancyBySlug } from '@/shared/api/get-detail-vacancy';
import { META_DESCRIPTION_MAX_LENGTH } from '@/shared/config/seo/seo.constants';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import { isRouteSlug } from '@/shared/helpers/is-route-slug';
import { normalizeMetaText } from '@/shared/helpers/normalize-meta-text';
import DetailVacancyPage from '@/views/detail-vacancy-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

type DetailVacancyProps = { params: Promise<{ slug: string }> };
const route = SITE_NAVIGATION.vakansii;

export const revalidate = 60;

export async function generateStaticParams() {
    return (await getAllVacancyCards(true)).map(({ slug }) => ({ slug }));
}

const loadVacancy = cache(async (slug: string) => {
    if (!isRouteSlug(slug)) notFound();
    const vacancy = await getDetailVacancyBySlug(slug);
    if (!vacancy) notFound();

    const title =
        normalizeMetaText(vacancy.hero?.vacancy_name) ??
        slug.replace(/[-_]+/g, ' ');
    const description =
        normalizeMetaText(
            vacancy.hero?.description,
            META_DESCRIPTION_MAX_LENGTH
        ) ?? `${title} — вакансия стоматологии «Алекса» в Ростове-на-Дону.`;
    return { vacancy, title, description, path: `${route}/${slug}` };
});

export async function generateMetadata({
    params,
}: DetailVacancyProps): Promise<Metadata> {
    const { slug } = await params;
    const { title, description, path } = await loadVacancy(slug);
    return buildMetadata(route, { url: path, title, description });
}

export default async function DetailVacancy({ params }: DetailVacancyProps) {
    const { slug } = await params;
    const { vacancy, title, path } = await loadVacancy(slug);

    return (
        <PageFrame route={route} current={{ path, name: title }}>
            <DetailVacancyPage
                {...vacancy}
                slug={slug}
                hero={{ ...vacancy.hero, vacancy_name: title }}
            />
        </PageFrame>
    );
}
