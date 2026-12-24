import { useInfiniteQuery } from '@tanstack/react-query';

import { getAllNews, NEWS_PER_PAGE } from '@/entities/news/api/get-all-news';
import type { GetAllNewsResponseType } from '@/entities/news/types/news.types';

export const useGetAllNews = ({
    initialData,
    perPage = NEWS_PER_PAGE,
    surface = 'home',
    enabled = true,
}: {
    initialData?: GetAllNewsResponseType;
    perPage?: number;
    surface?: 'home' | 'blog';
    enabled?: boolean;
}) => {
    const initialPage = initialData?.pagination?.page ?? 1;

    return useInfiniteQuery({
        queryKey: ['news', surface, perPage, initialPage],
        queryFn: async ({ pageParam }) => {
            const response = await getAllNews({ page: pageParam, perPage });
            if (!response || response.pagination.page !== pageParam) {
                throw new Error('Article page unavailable');
            }
            return response;
        },
        initialPageParam: initialPage,
        getNextPageParam: (lastPage) => {
            const { page, totalPages } = lastPage?.pagination ?? {};
            if (page === undefined || totalPages === undefined)
                return undefined;
            return page < totalPages ? page + 1 : undefined;
        },
        initialData: initialData
            ? {
                  pages: [initialData],
                  pageParams: [initialPage],
              }
            : undefined,
        enabled: enabled,
    });
};
