import type { Metadata } from 'next';

import { OG_IMAGE_SIZE } from '@/shared/config/seo/og-image-size';
import { PAGE_META } from '@/shared/config/seo/page-meta.constants';
import {
    DEFAULT_TITLE,
    OG_LOCALE,
    SITE_NAME,
} from '@/shared/config/seo/seo.constants';
import type { PageMeta, SiteRoute } from '@/shared/config/seo/types';

type MetadataOverrides = Partial<PageMeta> & {
    url?: string;
    openGraphType?: 'website' | 'article';
    openGraphImage?:
        | string
        | {
              url: string;
              width?: number;
              height?: number;
              alt?: string;
              type?: string;
          };
    robots?: { index?: boolean; follow?: boolean };
};

export const buildMetadata = (
    route: SiteRoute,
    overrides?: MetadataOverrides
): Metadata => {
    const base = PAGE_META[route];
    const title = overrides?.title ?? base.title;
    const description = overrides?.description ?? base.description;
    const isAbsoluteTitle = overrides?.isAbsoluteTitle ?? base.isAbsoluteTitle;
    const isNoIndex = overrides?.isNoIndex ?? base.isNoIndex;
    const url = overrides?.url ?? route;
    const ogTitle = isAbsoluteTitle ? title : `${title} | ${SITE_NAME}`;
    const image = overrides?.openGraphImage;
    const ogImage =
        typeof image === 'string'
            ? { url: image, alt: ogTitle }
            : (image ??
              (url === route
                  ? {
                        url: `/og?title=${encodeURIComponent(title)}`,
                        ...OG_IMAGE_SIZE,
                        alt: ogTitle,
                    }
                  : {
                        url: '/opengraph-image',
                        ...OG_IMAGE_SIZE,
                        alt: DEFAULT_TITLE,
                    }));
    const robots = {
        ...(isNoIndex ? { index: false, follow: true } : {}),
        ...overrides?.robots,
    };

    return {
        title: isAbsoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type: overrides?.openGraphType ?? 'website',
            locale: OG_LOCALE,
            siteName: SITE_NAME,
            url,
            title: ogTitle,
            description,
            images: [ogImage],
        },
        ...(Object.keys(robots).length ? { robots } : {}),
    };
};
