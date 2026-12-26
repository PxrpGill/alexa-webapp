import { API_URLS } from '@/shared/api/api-urls';
import apiInstance from '@/shared/config/api-instance';
import type { PostRequestResponseType } from '@/shared/types/post-requests.types';

import type { RequestToPromotionType } from '../types/request-to-promotion.types';

export const requestToPromotion = async (
    requestData: RequestToPromotionType
): Promise<PostRequestResponseType> => {
    const response = await apiInstance.post<PostRequestResponseType>(
        API_URLS.requestToPromotion,
        requestData
    );
    return response.data;
};
