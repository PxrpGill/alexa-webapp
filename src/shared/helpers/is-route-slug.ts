export const isRouteSlug = (slug: unknown): slug is string =>
    typeof slug === 'string' && slug.length > 0 && !/[^a-zA-Z0-9_-]/.test(slug);
