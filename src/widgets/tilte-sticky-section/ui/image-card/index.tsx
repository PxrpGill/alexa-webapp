'use client';

import ButtonIcon from '@/public/icons/button-teeth.svg';
import { useSiteButtonProps } from '@/shared/helpers/define-site-button-props';
import Button from '@/shared/ui/button';
import Picture from '@/shared/ui/picture';

import type {
    ImageCardProps,
    TitleBlockProps,
} from '../../types/title-sticky-section.types';

import css from './index.module.css';

export default function ImageCard({
    button,
    title,
    poster,
    className,
}: ImageCardProps & Pick<TitleBlockProps, 'title'>) {
    const buttonProps = useSiteButtonProps(button, { title, source: 'cta' });

    return (
        <div className={`${css.root} ${className}`}>
            <div className={css.pictureWrapper}>
                {poster && <Picture poster={poster} />}
            </div>
            {button && (
                <Button
                    className={css.button}
                    rightIcon={<ButtonIcon className={css.buttonIcon} />}
                    {...buttonProps}
                >
                    {button.title ?? 'Записаться на прием'}
                </Button>
            )}
        </div>
    );
}
