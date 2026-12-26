import { useMutation } from '@tanstack/react-query';
import { useRef } from 'react';

import { type LeadGoal, submitWithGoals } from '@/shared/analytics';

import type {
    PostRequestResponseType,
    PostRequestType,
} from '../types/post-requests.types';

export function useLeadSubmission(
    post: (data: PostRequestType) => Promise<PostRequestResponseType>,
    goal: LeadGoal
) {
    const submitting = useRef(false);
    const { mutate, isPending, isSuccess, isError } = useMutation({
        mutationFn: (data: PostRequestType) =>
            submitWithGoals(() => post(data), goal),
        retry: false,
    });

    function submit(data: PostRequestType, onSuccess?: () => void) {
        if (submitting.current || isPending) return;

        submitting.current = true;
        mutate(data, {
            onSuccess,
            onSettled: () => {
                submitting.current = false;
            },
        });
    }

    return { submit, isPending, isSuccess, isError };
}
