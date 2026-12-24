import { SITE_URL } from '@/shared/config/seo/seo.constants';

export const canonicalUrl = (path: string): string =>
    path === '/' ? SITE_URL : new URL(path, SITE_URL).href;
