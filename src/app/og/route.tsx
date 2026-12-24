import type { NextRequest } from 'next/server';

import { renderOgImage } from '@/shared/config/seo/og-image';
import { PAGE_META } from '@/shared/config/seo/page-meta.constants';
import { resolveOgTitle } from '@/shared/config/seo/resolve-og-title';

export const revalidate = 3600;

const allowedTitles = new Set(
    Object.values(PAGE_META).map(({ title }) => title)
);

export async function GET(request: NextRequest) {
    const title = resolveOgTitle(
        request.nextUrl.searchParams.get('title'),
        allowedTitles
    );

    const response = await renderOgImage(title);

    response.headers.set(
        'Cache-Control',
        'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400'
    );

    return response;
}
