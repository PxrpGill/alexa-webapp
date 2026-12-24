import { parseFragment } from 'parse5';

import { cleanHtmlText } from './html-content';

export const normalizeMetaText = (
    raw: string | null | undefined,
    maxLength?: number
): string | undefined => {
    if (!raw) return undefined;

    const text = cleanHtmlText(parseFragment(raw));
    if (!text) return undefined;
    if (maxLength === undefined || text.length <= maxLength) return text;

    const cut = text.slice(0, maxLength - 1);
    const lastSpace = cut.lastIndexOf(' ');
    return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
};
