/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

import ButtonIconSVG from '@/public/icons/button-teeth.svg';
import Button from '@/shared/ui/button';

import type { TextBlockProps } from '../../types/title-description-slider.types';

import css from './index.module.css';

export default function TextBlock({
    title,
    description,
    className,
    withButton,
    headingLevel,
}: TextBlockProps & { headingLevel: 2 | 3 }) {
    const Heading = headingLevel === 2 ? 'h2' : 'h3';
    return (
        <article className={`${css.root} ${className}`.trim()}>
            {title && (
                <Heading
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
            {withButton && (
                <Button
                    className={css.button}
                    rightIcon={<ButtonIconSVG className={css.icon} />}
                >
                    Получить консультацию
                </Button>
            )}
        </article>
    );
}
