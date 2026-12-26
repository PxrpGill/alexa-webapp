import { useMutation } from '@tanstack/react-query';
import { useRef } from 'react';

import type {
    PostRequestResponseType,
    PostRequestType,
} from '../types/post-requests.types';

export function useLeadSubmission(
    post: (data: PostRequestType) => Promise<PostRequestResponseType>
) {
    const submitting = useRef(false);
    const { mutate, isPending, isSuccess, isError } = useMutation({
        mutationFn: post,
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
