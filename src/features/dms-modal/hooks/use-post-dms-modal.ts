import { postDMSForm } from '@/shared/api/post-dms-form';
import { useLeadSubmission } from '@/shared/hooks/use-lead-submission';

export const usePostDMSModal = () =>
    useLeadSubmission(postDMSForm, 'dms_success');
