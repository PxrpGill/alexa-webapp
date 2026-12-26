import { useMutation } from '@tanstack/react-query';
import { useRef } from 'react';

import { type LeadGoal, submitWithGoals } from '@/shared/analytics';

export function useLeadSubmission<TData, TResponse>(
    post: (data: TData) => Promise<TResponse>,
    goal: LeadGoal
) {
    const submitting = useRef(false);
    const { mutate, isPending, isSuccess, isError } = useMutation({
        mutationFn: (data: TData) => submitWithGoals(() => post(data), goal),
        retry: false,
        onSettled: () => {
            submitting.current = false;
        },
    });

    function submit(data: TData, onSuccess?: () => void) {
        if (submitting.current || isPending) return;

        submitting.current = true;
        mutate(data, {
            onSuccess,
        });
    }

    return { submit, isPending, isSuccess, isError };
}
