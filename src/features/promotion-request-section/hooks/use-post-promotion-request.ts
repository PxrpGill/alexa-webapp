import { useMutation } from '@tanstack/react-query';

import { requestToPromotion } from '@/entities/promotion/api/request-to-promotion';
import type { RequestToPromotionType } from '@/entities/promotion/types/request-to-promotion.types';
import { submitWithGoals } from '@/shared/analytics';

export const usePostPromotionRequest = ({
    toggleSuccess,
}: {
    toggleSuccess: () => void;
}) => {
    const mutation = useMutation({
        mutationFn: async (data: RequestToPromotionType) =>
            submitWithGoals(
                () => requestToPromotion(data),
                'promotion_success'
            ),
        retry: false,
        onSuccess: () => {
            toggleSuccess();
        },
        onError: () => {},
    });

    return mutation;
};
