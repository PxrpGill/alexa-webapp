/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

import Picture from '@/shared/ui/picture';

import type { SlideVariantProps } from '../../types/hero-slider-section.types';

import css from './index.module.css';
import SlideCard from './slide-card';

export default function HeroSlide({
    title,
    legend,
    subtitle,
    card,
    poster,
    className,
    textTheme = 'dark',
    isPriority = false,
    hasPoster = true,
}: SlideVariantProps) {
    const visiblePoster = hasPoster ? poster : undefined;

    return (
        <div className={`${css.root} ${className}`}>
            {visiblePoster && (
                <div className={css.poster}>
                    <Picture
                        poster={visiblePoster}
                        loading={isPriority ? 'eager' : 'lazy'}
                        fetchPriority={isPriority ? 'high' : undefined}
                    />
                </div>
            )}
            <div className={`${css.titleBlock} ${css[textTheme]}`}>
                {subtitle && isPriority ? (
                    <h1
                        className={css.subtitle}
                        dangerouslySetInnerHTML={{ __html: subtitle }}
                    />
                ) : (
                    subtitle && (
                        <p
                            className={css.subtitle}
                            dangerouslySetInnerHTML={{ __html: subtitle }}
                        />
                    )
                )}
                {title &&
                    (isPriority && !subtitle ? (
                        <h1
                            className={css.title}
                            dangerouslySetInnerHTML={{ __html: title }}
                        />
                    ) : (
                        <p
                            className={css.title}
                            dangerouslySetInnerHTML={{ __html: title }}
                        />
                    ))}
                {legend && (
                    <p
                        dangerouslySetInnerHTML={{ __html: legend }}
                        className={css.legend}
                    />
                )}
            </div>
            {card && <SlideCard {...card} className={css.card} />}
        </div>
    );
}
