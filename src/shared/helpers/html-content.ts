import { type DefaultTreeAdapterTypes, parseFragment } from 'parse5';

type HtmlNode = DefaultTreeAdapterTypes.Node;
type HtmlElement = DefaultTreeAdapterTypes.Element;

const NON_CONTENT = new Set(['script', 'style', 'template', 'noscript']);
const BLOCK = new Set([
    'address',
    'article',
    'blockquote',
    'br',
    'div',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'li',
    'p',
    'section',
    'td',
    'tr',
]);

export function htmlText(node: HtmlNode): string {
    if ('value' in node && node.nodeName === '#text') return node.value;
    if (!('childNodes' in node)) return '';
    if ('tagName' in node && NON_CONTENT.has(node.tagName)) return '';

    const content = node.childNodes.map(htmlText).join('');
    return 'tagName' in node && BLOCK.has(node.tagName)
        ? ` ${content} `
        : content;
}

export const cleanHtmlText = (node: HtmlNode): string =>
    htmlText(node).replace(/\s+/g, ' ').trim();

function collectH1(node: HtmlNode, headings: HtmlElement[]) {
    if ('tagName' in node) {
        if (NON_CONTENT.has(node.tagName)) return;
        if (node.tagName === 'h1') headings.push(node);
    }
    if ('childNodes' in node) {
        for (const child of node.childNodes) collectH1(child, headings);
    }
}

export function prepareArticleContent(content: string) {
    const fragment = parseFragment(content, { sourceCodeLocationInfo: true });
    const headings: HtmlElement[] = [];
    collectH1(fragment, headings);

    const mainHeading = headings.find((node) => cleanHtmlText(node));
    const replacements = headings.flatMap((heading) => {
        if (heading === mainHeading) return [];
        const { startTag, endTag } = heading.sourceCodeLocation ?? {};
        return [startTag?.startOffset, endTag?.startOffset].filter(
            (offset): offset is number => offset !== undefined
        );
    });

    let html = content;
    for (const offset of replacements.sort((a, b) => b - a)) {
        const tagName = offset + (html[offset + 1] === '/' ? 2 : 1);
        html = `${html.slice(0, tagName)}h2${html.slice(tagName + 2)}`;
    }

    return {
        html,
        heading: mainHeading ? cleanHtmlText(mainHeading) : undefined,
        text: cleanHtmlText(fragment),
    };
}
