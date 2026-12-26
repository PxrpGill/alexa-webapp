import { postAppointmentForm } from '@/shared/api/post-apponitment-form';
import { useLeadSubmission } from '@/shared/hooks/use-lead-submission';

export const usePostAppointmentScheduling = () =>
    useLeadSubmission(postAppointmentForm, 'appointment_success');
