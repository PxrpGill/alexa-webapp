/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

'use client';

import ButtonIconSVG from '@/public/icons/button-teeth.svg';
import { useSiteButtonProps } from '@/shared/helpers/define-site-button-props';
import Button from '@/shared/ui/button';

import type { CtaBlockProps } from '../../types/stomatology-program.types';

import css from './index.module.css';

export default function CtaBlock({ title, button, className }: CtaBlockProps) {
    const buttonProps = useSiteButtonProps(button, { title, source: 'cta' });

    if (!title) return null;

    return (
        <div className={`${css.root} ${className}`}>
            {title && (
                <h4
                    dangerouslySetInnerHTML={{ __html: title }}
                    className={css.title}
                />
            )}
            {button && (
                <Button
                    className={css.button}
                    rightIcon={<ButtonIconSVG className={css.icon} />}
                    {...buttonProps}
                >
                    {button.title}
                </Button>
            )}
        </div>
    );
}
