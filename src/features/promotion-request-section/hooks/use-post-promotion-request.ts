import { requestToPromotion } from '@/entities/promotion/api/request-to-promotion';
import { useLeadSubmission } from '@/shared/hooks/use-lead-submission';

export const usePostPromotionRequest = ({
    toggleSuccess,
}: {
    toggleSuccess: () => void;
}) => {
    const { submit, ...state } = useLeadSubmission(
        requestToPromotion,
        'promotion_success'
    );
    return {
        ...state,
        submit: (data: Parameters<typeof requestToPromotion>[0]) =>
            submit(data, toggleSuccess),
    };
};
