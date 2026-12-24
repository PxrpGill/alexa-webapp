import { cache } from 'react';

import { API_URLS } from '@/shared/api/api-urls';
import { handleFetchError } from '@/shared/api/handle-fetch-error';
import apiInstance from '@/shared/config/api-instance';
import type { PaginationType } from '@/shared/types/pagination.types';

import type { GetAllNewsResponseType } from '../types/news.types';

export const NEWS_PER_PAGE = 6;

export const getAllNews = cache(
    async ({
        page = 1,
        perPage = NEWS_PER_PAGE,
    }: Partial<PaginationType> = {}): Promise<
        GetAllNewsResponseType | undefined
    > => {
        try {
            const response = await apiInstance.get(API_URLS.getAllBlogs, {
                params: {
                    page,
                    perPage,
                },
            });

            return response.data as GetAllNewsResponseType;
        } catch (error) {
            return handleFetchError(error);
        }
    }
);
