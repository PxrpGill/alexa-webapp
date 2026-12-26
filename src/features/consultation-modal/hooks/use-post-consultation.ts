import { postConsultationForm } from '@/shared/api/post-consultation-form';
import { useLeadSubmission } from '@/shared/hooks/use-lead-submission';

export const usePostConsultaiton = () =>
    useLeadSubmission(postConsultationForm, 'consultation_success');
