/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: toJsonLd escapes inline script delimiters. */
import { toJsonLd } from '@/shared/helpers/to-json-ld';

export default function JsonLd({ value }: { value: unknown }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: toJsonLd(value) }}
        />
    );
}
