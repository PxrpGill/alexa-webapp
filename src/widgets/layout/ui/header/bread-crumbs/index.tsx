'use client';

import Link from 'next/link';
import { useContext } from 'react';

import type { PropsWithClassName } from '@/shared/types/props-with-classname';

import { BreadcrumbContext } from '../../../models/breadcrumb-context';

import css from './index.module.css';

export default function BreadCrumbs({ className }: PropsWithClassName) {
    const crumbs = useContext(BreadcrumbContext);

    return (
        <nav className={`${css.root} ${className}`} aria-label="Хлебные крошки">
            {crumbs.map(({ path, name }, index) => (
                <span key={path}>
                    {index > 0 && <span aria-hidden="true"> / </span>}
                    {index === crumbs.length - 1 && index > 0 ? (
                        <span aria-current="page" title={name}>
                            {name}
                        </span>
                    ) : (
                        <Link className={css.link} href={path}>
                            {name}
                        </Link>
                    )}
                </span>
            ))}
        </nav>
    );
}
