'use client';

import type { PropsWithChildren } from 'react';

import type { Breadcrumb } from '@/shared/config/seo/types';

import { BreadcrumbContext } from '../../models/breadcrumb-context';
import Header from '../header';

export default function PageChrome({
    breadcrumbs,
    children,
}: PropsWithChildren<{ breadcrumbs?: Breadcrumb[] }>) {
    const content = (
        <>
            <Header />
            {children}
        </>
    );
    return breadcrumbs ? (
        <BreadcrumbContext.Provider value={breadcrumbs}>
            {content}
        </BreadcrumbContext.Provider>
    ) : (
        content
    );
}
