import { canonicalUrl } from '@/shared/helpers/canonical-url';
import { isoDate } from '@/shared/helpers/iso-date';

import { ORGANIZATION_ID } from './organization';

type ArticleJsonLdParams = {
    title: string;
    description?: string;
    path: string;
    publishDate?: string;
    modifiedDate?: string;
    image?: string;
    author?: { name: string; url?: string };
};

export function buildArticleJsonLd({
    title,
    description,
    path,
    publishDate,
    modifiedDate,
    image,
    author,
}: ArticleJsonLdParams) {
    const url = canonicalUrl(path);
    const datePublished = isoDate(publishDate);
    const dateModified = isoDate(modifiedDate);

    return {
        '@context': 'https://schema.org',
        '@id': `${url}#article`,
        '@type': 'Article',
        headline: title,
        description,
        datePublished,
        dateModified,
        image,
        author: author && { '@type': 'Person', ...author },
        url,
        mainEntityOfPage: { '@id': url },
        publisher: { '@id': ORGANIZATION_ID },
    };
}
