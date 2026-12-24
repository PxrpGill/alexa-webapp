/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

'use client';

import { AnimationWrapper } from '@/shared/ui/animation-wrapper';
import Picture from '@/shared/ui/picture';

import type { SectionHeaderProps } from '../../types/quadro-section.types';

import Card from './card';
import css from './index.module.css';

export default function SectionHeader({
    title,
    card,
    description,
    poster,
    underDescription,
    isPageHero,
}: SectionHeaderProps & { isPageHero: boolean }) {
    const Heading = isPageHero ? 'h1' : 'h2';
    return (
        <AnimationWrapper as="div" className={`${css.root}`}>
            <div className={css.titleBlock}>
                {description && (
                    <p
                        dangerouslySetInnerHTML={{ __html: description }}
                        className={css.description}
                    />
                )}
                {title && (
                    <Heading
                        dangerouslySetInnerHTML={{ __html: title }}
                        className={css.title}
                    />
                )}
                {underDescription && (
                    <p
                        dangerouslySetInnerHTML={{ __html: underDescription }}
                        className={css.underDescription}
                    />
                )}
                {card && <Card {...card} className={css.desktopCard} />}
            </div>
            <div className={css.imageBlock}>
                {/* Первая секция сервисных страниц: её постер и есть
				    LCP-элемент, поэтому грузим его сразу и в приоритете. */}
                {poster && (
                    <Picture
                        poster={poster}
                        loading={isPageHero ? 'eager' : 'lazy'}
                        fetchPriority={isPageHero ? 'high' : undefined}
                    />
                )}
            </div>
            {card && <Card {...card} className={css.mobileCard} />}
        </AnimationWrapper>
    );
}
