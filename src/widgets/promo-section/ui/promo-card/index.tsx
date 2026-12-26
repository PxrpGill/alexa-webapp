/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

'use client';

import ButtonIconSVG from '@/public/icons/button-teeth.svg';
import { useSiteButtonProps } from '@/shared/helpers/define-site-button-props';
import Button from '@/shared/ui/button';

import type { PromoCardProps } from '../../types/promo-section.types';

import css from './index.module.css';

export default function PromoCard({
    className,
    title,
    content,
    button,
    theme = 'light',
}: PromoCardProps) {
    const buttonProps = useSiteButtonProps(button, { title, source: 'cta' });

    return (
        <article className={`${css.root} ${className} ${css[theme]}`}>
            {title && (
                <h3
                    dangerouslySetInnerHTML={{ __html: title }}
                    className={css.title}
                />
            )}
            {content && (
                <div
                    dangerouslySetInnerHTML={{ __html: content }}
                    className={css.content}
                />
            )}
            {button && (
                <Button
                    className={css.button}
                    rightIcon={<ButtonIconSVG className={css.icon} />}
                    {...buttonProps}
                >
                    {button.title ?? 'Записаться на прием'}
                </Button>
            )}
        </article>
    );
}
