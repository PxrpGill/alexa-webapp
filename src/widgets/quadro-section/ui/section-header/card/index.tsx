/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

'use client';

import ButtonIconSVG from '@/public/icons/button-teeth.svg';
import { useSiteButtonProps } from '@/shared/helpers/define-site-button-props';
import Button from '@/shared/ui/button';
import type { SectionHeaderCardProps } from '@/widgets/quadro-section/types/quadro-section.types';

import css from './index.module.css';

export default function Card({
    title,
    button,
    description,
    className,
}: SectionHeaderCardProps) {
    const buttonProps = useSiteButtonProps(button, { title, source: 'cta' });

    return (
        <article className={`${css.root} ${className}`}>
            <div className={css.textContent}>
                {title && (
                    <p
                        dangerouslySetInnerHTML={{ __html: title }}
                        className={css.title}
                    />
                )}
                {description && (
                    <div
                        dangerouslySetInnerHTML={{ __html: description }}
                        className={css.description}
                    />
                )}
            </div>
            {button && (
                <Button
                    rightIcon={<ButtonIconSVG className={css.icon} />}
                    className={css.button}
                    {...buttonProps}
                >
                    {button.title ?? 'Записаться  на прием'}
                </Button>
            )}
        </article>
    );
}
