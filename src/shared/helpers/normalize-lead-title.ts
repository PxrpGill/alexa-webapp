import { normalizeMetaText } from './normalize-meta-text';

export function normalizeLeadTitle(raw?: string): string | undefined {
    const text = normalizeMetaText(raw);
    if (!text || text.length <= 255) return text;

    let length = 0;
    for (const { segment, index } of new Intl.Segmenter().segment(text)) {
        length += Array.from(segment).length;
        if (length > 255) return text.slice(0, index).trimEnd() || undefined;
    }

    return text;
}
