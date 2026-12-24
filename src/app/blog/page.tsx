import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import { notFound, permanentRedirect } from 'next/navigation';
import { cache } from 'react';

import { getAllNews } from '@/entities/news/api/get-all-news';
import { assertNewsPage } from '@/entities/news/api/get-all-published-news';
import { blogPageUrl, parseBlogPage } from '@/shared/config/blog-pagination';
import { PAGE_META } from '@/shared/config/seo/page-meta.constants';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import BlogPage from '@/views/blog-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const revalidate = 60;

type BlogSearchParams = Record<string, string | string[] | undefined>;
type BlogProps = { searchParams: Promise<BlogSearchParams> };

const getCachedBlogPage = unstable_cache(
    async (page: number) => assertNewsPage(await getAllNews({ page })),
    ['blog-page-data'],
    { revalidate }
);

const loadPage = cache(async (page: number) => {
    const first = await getCachedBlogPage(1);
    if (page > first.pagination.totalPages) notFound();

    const data = page === 1 ? first : await getCachedBlogPage(page);
    if (data.pagination.page !== page) notFound();
    return data;
});

async function resolvePage(params: Promise<BlogSearchParams>) {
    const { page: pageParam, ...rest } = await params;
    const page = parseBlogPage(pageParam);
    if (page === undefined) notFound();
    if (pageParam === '1') {
        const query = new URLSearchParams();
        for (const [key, values] of Object.entries(rest)) {
            for (const value of Array.isArray(values) ? values : [values]) {
                if (value !== undefined) query.append(key, value);
            }
        }
        permanentRedirect(
            query.size ? `${blogPageUrl(1)}?${query}` : blogPageUrl(1)
        );
    }

    return { page, data: await loadPage(page) };
}

export async function generateMetadata({
    searchParams,
}: BlogProps): Promise<Metadata> {
    const { page } = await resolvePage(searchParams);
    const route = SITE_NAVIGATION.blog;
    if (page === 1) return buildMetadata(route);

    const { title, description } = PAGE_META[route];
    return buildMetadata(route, {
        url: blogPageUrl(page),
        title: `${title} — страница ${page}`,
        description: `Страница ${page}. ${description}`,
    });
}

export default async function Blog({ searchParams }: BlogProps) {
    const { page, data } = await resolvePage(searchParams);
    return (
        <PageFrame
            route={SITE_NAVIGATION.blog}
            current={
                page > 1
                    ? {
                          path: blogPageUrl(page),
                          name: `Страница ${page}`,
                      }
                    : undefined
            }
        >
            <BlogPage initialNewsData={data} />
        </PageFrame>
    );
}
