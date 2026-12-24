import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import { getAllPublishedNews } from '@/entities/news/api/get-all-published-news';
import { getSingleNews } from '@/entities/news/api/get-single-news';
import { buildArticleJsonLd } from '@/shared/config/seo/article-json-ld';
import { META_DESCRIPTION_MAX_LENGTH } from '@/shared/config/seo/seo.constants';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { buildMetadata } from '@/shared/helpers/build-metadata';
import { prepareArticleContent } from '@/shared/helpers/html-content';
import { isRouteSlug } from '@/shared/helpers/is-route-slug';
import { normalizeMetaText } from '@/shared/helpers/normalize-meta-text';
import { describeOgImage, seoImage } from '@/shared/helpers/seo-image';
import JsonLd from '@/shared/ui/json-ld';
import SingleBlogPage from '@/views/single-blog-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

type SingleBlogProps = { params: Promise<{ slug: string }> };
const route = SITE_NAVIGATION.blog;

export const revalidate = 60;

export async function generateStaticParams() {
    return (await getAllPublishedNews()).map(({ slug }) => ({ slug }));
}

const loadArticle = cache(async (slug: string) => {
    if (!isRouteSlug(slug)) notFound();
    const news = await getSingleNews(slug);
    if (!news) notFound();

    const content = prepareArticleContent(news.content ?? '');
    const title =
        normalizeMetaText(news.title) ??
        content.heading ??
        slug.replace(/[-_]+/g, ' ');
    const description =
        normalizeMetaText(news.description, META_DESCRIPTION_MAX_LENGTH) ??
        normalizeMetaText(content.text, META_DESCRIPTION_MAX_LENGTH) ??
        `${title} — статья в блоге стоматологии «Алекса».`;
    const image = seoImage(news.poster) ?? seoImage(news.previewPoster);
    const path = `${route}/${slug}`;

    return { news, content, title, description, image, path };
});

export async function generateMetadata({
    params,
}: SingleBlogProps): Promise<Metadata> {
    const { slug } = await params;
    const { title, description, image, path } = await loadArticle(slug);

    return buildMetadata(route, {
        url: path,
        title,
        description,
        openGraphType: 'article',
        openGraphImage: describeOgImage(image, title),
    });
}

export default async function SingleBlog({ params }: SingleBlogProps) {
    const { slug } = await params;
    const { news, content, title, description, image, path } =
        await loadArticle(slug);
    const article = buildArticleJsonLd({
        title: content.heading ?? title,
        description,
        path,
        publishDate: news.publishDate,
        image,
    });

    return (
        <PageFrame route={route} current={{ path, name: title }}>
            <JsonLd value={article} />
            <SingleBlogPage
                poster={news.poster}
                content={content.html}
                heading={content.heading ? undefined : title}
            />
        </PageFrame>
    );
}
