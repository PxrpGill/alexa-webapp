'use client';

import { createContext } from 'react';

import type { Breadcrumb } from '@/shared/config/seo/types';

export const BreadcrumbContext = createContext<readonly Breadcrumb[]>([
    { path: '/', name: 'Главная' },
]);
