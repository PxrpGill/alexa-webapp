/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: содержимое карточки предоставляется CMS. */

import Link from 'next/link';

import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { formatDayMonthYear } from '@/shared/helpers/format-day-month-year';
import { isRouteSlug } from '@/shared/helpers/is-route-slug';
import { isoDate } from '@/shared/helpers/iso-date';
import Picture from '@/shared/ui/picture';

import type { NewsCardProps } from '../../types/news-card.types';

import css from './index.module.css';

export default function NewsCard({
    title,
    description,
    className,
    publishDate,
    previewPoster,
    slug,
    headingLevel = 3,
}: NewsCardProps) {
    const Heading = headingLevel === 2 ? 'h2' : 'h3';
    const dateTime = isoDate(publishDate);

    return (
        <article className={`${css.root} ${className}`}>
            <div className={css.wrapper}>
                {previewPoster && <Picture poster={previewPoster} />}
            </div>
            <header className={css.info}>
                {title && (
                    <Heading className={css.title}>
                        {isRouteSlug(slug) ? (
                            <Link
                                className={css.link}
                                href={`${SITE_NAVIGATION.blog}/${slug}`}
                            >
                                <span
                                    dangerouslySetInnerHTML={{ __html: title }}
                                />
                            </Link>
                        ) : (
                            <span dangerouslySetInnerHTML={{ __html: title }} />
                        )}
                    </Heading>
                )}
                {description && (
                    <p
                        className={css.description}
                        dangerouslySetInnerHTML={{ __html: description }}
                    />
                )}
                {dateTime && (
                    <time className={css.time} dateTime={dateTime}>
                        {formatDayMonthYear(dateTime)}
                    </time>
                )}
            </header>
        </article>
    );
}
