import { SITE_NAVIGATION } from './site-navigation';

export const blogPageUrl = (page: number) =>
    page === 1 ? SITE_NAVIGATION.blog : `${SITE_NAVIGATION.blog}?page=${page}`;

export function parseBlogPage(param: string | string[] | undefined) {
    if (param === undefined) return 1;
    if (typeof param !== 'string' || !/^[1-9][0-9]*$/.test(param)) return;
    const page = Number(param);
    return Number.isSafeInteger(page) && String(page) === param
        ? page
        : undefined;
}
