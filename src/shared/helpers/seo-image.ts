import { SITE_URL } from '@/shared/config/seo/seo.constants';
import type { PictureFormatType } from '@/shared/ui/picture';

export function seoImage(
    poster?: PictureFormatType | null
): string | undefined {
    const source =
        poster?.original?.src ||
        poster?.webp?.src ||
        poster?.avif?.src ||
        poster?.original?.mobile ||
        poster?.webp?.mobile ||
        poster?.avif?.mobile;
    if (!source) return;

    try {
        const url = new URL(source, SITE_URL);
        if (url.protocol === 'https:' || url.protocol === 'http:')
            return url.href;
    } catch {
        // Fall back to the site's OG image when media is unavailable.
    }
}

const OG_IMAGE_TYPES: Record<string, string> = {
    avif: 'image/avif',
    gif: 'image/gif',
    jpeg: 'image/jpeg',
    jpg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
};

export function describeOgImage(url: string | undefined, alt: string) {
    if (!url) return;
    const extension = new URL(url).pathname.split('.').at(-1)?.toLowerCase();
    return {
        url,
        alt,
        type: extension ? OG_IMAGE_TYPES[extension] : undefined,
    };
}
