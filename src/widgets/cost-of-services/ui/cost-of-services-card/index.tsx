/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

'use client';

import ButtonIconSVG from '@/public/icons/button-teeth.svg';
import { useSiteButtonProps } from '@/shared/helpers/define-site-button-props';
import { formatPrice } from '@/shared/helpers/format-price';
import Button from '@/shared/ui/button';

import type { CostOfServicesCardProps } from '../../types/cost-of-services.types';

import css from './index.module.css';

export default function CostOfServicesCard({
    title,
    description,
    price,
    button,
    className,
    priceType,
}: CostOfServicesCardProps) {
    const buttonProps = useSiteButtonProps(button, {
        title,
        source: 'price_card',
    });

    return (
        <article className={`${css.root} ${className}`}>
            <div className={css.contentPart}>
                <div className={css.titleBlock}>
                    {title && (
                        <h3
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
                {typeof price === 'number' && (
                    <p className={css.price}>
                        {price === 0 ? (
                            'Бесплатно'
                        ) : (
                            <>
                                {priceType === 'from' && 'От'}{' '}
                                {formatPrice(price)} ₽
                            </>
                        )}
                    </p>
                )}
            </div>
            {button && (
                <Button
                    className={css.button}
                    rightIcon={<ButtonIconSVG className={css.icon} />}
                    {...buttonProps}
                >
                    {button.title}
                </Button>
            )}
        </article>
    );
}
