import Link from 'next/link';

import { blogPageUrl } from '@/shared/config/blog-pagination';
import { AnimationWrapper } from '@/shared/ui/animation-wrapper';
import ParentNewsSection from '@/widgets/parent-news-section';

import css from './index.module.css';
import type { BlogPageProps } from './types/blog-page.types';

export default function BlogPage({ initialNewsData }: BlogPageProps) {
    const { page, totalPages } = initialNewsData.pagination;

    return (
        <main className="page-offset">
            <AnimationWrapper
                className={`${css.titleBlock} section-md container`}
            >
                <h1 className={css.title}>Блог</h1>
            </AnimationWrapper>
            <ParentNewsSection
                className="section"
                news={initialNewsData}
                surface="blog"
            />
            {(page > 1 || page < totalPages) && (
                <nav
                    aria-label="Страницы блога"
                    className={`container section-sm ${css.pagination}`}
                >
                    {page > 1 && (
                        <Link href={blogPageUrl(page - 1)} rel="prev">
                            Назад
                        </Link>
                    )}
                    {page < totalPages && (
                        <Link href={blogPageUrl(page + 1)} rel="next">
                            Далее
                        </Link>
                    )}
                </nav>
            )}
        </main>
    );
}
