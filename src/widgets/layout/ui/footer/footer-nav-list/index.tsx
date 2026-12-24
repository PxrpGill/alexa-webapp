/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */
/** biome-ignore-all lint/suspicious/noArrayIndexKey: intentional suppression */

import Link from 'next/link';
import { useId } from 'react';

import type { SiteLinkProps } from '@/shared/types/button.types';
import type { PropsWithClassName } from '@/shared/types/props-with-classname';

import css from './index.module.css';

export type FooterNavListProps = {
    title?: string;
    list?: SiteLinkProps[];
} & PropsWithClassName;

export default function FooterNavList({
    className,
    title,
    list,
}: FooterNavListProps) {
    const labelId = useId();
    if (!list?.length) return null;

    return (
        <nav
            className={`${css.root} ${className}`}
            aria-labelledby={title ? labelId : undefined}
            aria-label={title ? undefined : 'Полезные ссылки'}
        >
            {title && (
                <p
                    id={labelId}
                    dangerouslySetInnerHTML={{ __html: title }}
                    className={css.title}
                />
            )}
            <ul className={css.list}>
                {list.map((item, index) => (
                    <li key={index} className={css.paragraph}>
                        <Link
                            className={css.link}
                            href={item.href}
                            dangerouslySetInnerHTML={{
                                __html: item.title ?? '',
                            }}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
}
