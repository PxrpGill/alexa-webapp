/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: содержимое статьи предоставляется CMS. */

import type { SingleNewsProps } from '@/entities/news/types/news-card.types';
import Picture from '@/shared/ui/picture';

import css from './index.module.css';

export default function SingleBlogPage({
    content,
    heading,
    poster,
}: Pick<SingleNewsProps, 'content' | 'poster'> & { heading?: string }) {
    return (
        <main className="page-offset">
            <article>
                {poster && (
                    <div className={`${css.posterWrapper} section`}>
                        <Picture
                            poster={poster}
                            loading="eager"
                            fetchPriority="high"
                        />
                    </div>
                )}
                <div className="container">
                    <div className={css.content}>
                        {heading && <h1 className={css.heading}>{heading}</h1>}
                        {content && (
                            <div
                                dangerouslySetInnerHTML={{ __html: content }}
                            />
                        )}
                    </div>
                </div>
            </article>
        </main>
    );
}
