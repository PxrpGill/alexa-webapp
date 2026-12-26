import { useCallback, useEffect, useRef, useState } from 'react';

import { APPOINTMENT_ID } from '@/shared/config/global-constants.constants';
import { APPOINTMENT_LINK_EVENT } from '@/shared/helpers/handle-section-scroll';
import { normalizeLeadTitle } from '@/shared/helpers/normalize-lead-title';
import type { LeadContext } from '@/shared/types/lead-context.types';

const SCROLL_KEYS = new Set([
    'ArrowUp',
    'ArrowDown',
    'PageUp',
    'PageDown',
    'Home',
    'End',
    ' ',
]);

function trackAnchorScroll(section: HTMLElement, onArrival: () => void) {
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    let timer: ReturnType<typeof setTimeout>;
    const cancel = () => {
        controller.abort();
        clearTimeout(timer);
    };
    const margin =
        Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    // The entrance animation can move the section after scrollIntoView starts.
    const initialTarget =
        window.scrollY + section.getBoundingClientRect().top - margin;
    const hasArrived = () => {
        const root = document.scrollingElement;
        const rect = section.getBoundingClientRect();
        if (!root || rect.top >= innerHeight || rect.bottom <= 0) return false;

        const maxScroll = root.scrollHeight - root.clientHeight;
        const isAt = (target: number) =>
            Math.abs(
                window.scrollY - Math.max(0, Math.min(target, maxScroll))
            ) <= 2;

        return isAt(initialTarget) || isAt(window.scrollY + rect.top - margin);
    };
    const finish = () => {
        cancel();
        if (hasArrived()) onArrival();
    };

    if (hasArrived()) {
        onArrival();
        return cancel;
    }

    // Debounce scroll events for browsers that do not emit scrollend.
    timer = setTimeout(finish, 500);
    window.addEventListener(
        'scroll',
        () => {
            clearTimeout(timer);
            timer = setTimeout(finish, 150);
        },
        options
    );
    document.addEventListener(
        'scrollend',
        () => {
            if (hasArrived()) finish();
        },
        options
    );
    window.addEventListener('wheel', finish, options);
    window.addEventListener('touchstart', finish, options);
    window.addEventListener('pointerdown', finish, options);
    window.addEventListener(
        'keydown',
        (event) => {
            if (SCROLL_KEYS.has(event.key)) finish();
        },
        options
    );

    return cancel;
}

export function useAppointmentLinkContext(pathname: string) {
    const formRef = useRef<HTMLFormElement>(null);
    const cancelScroll = useRef<() => void>(undefined);
    const [active, setActive] = useState<{
        pathname: string;
        context: LeadContext;
    }>();

    const clearContext = useCallback(() => {
        cancelScroll.current?.();
        setActive(undefined);
    }, []);

    useEffect(() => {
        const section = formRef.current?.closest<HTMLElement>(
            `#${APPOINTMENT_ID.source}`
        );
        if (!section) return;

        clearContext();
        const receiveContext = (event: Event) => {
            clearContext();
            const context = (event as CustomEvent<LeadContext>).detail;
            if (!context) return;

            cancelScroll.current = trackAnchorScroll(section, () => {
                setActive({
                    pathname,
                    context: {
                        ...context,
                        title: normalizeLeadTitle(context.title),
                    },
                });
            });
        };
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) setActive(undefined);
        });

        section.addEventListener(APPOINTMENT_LINK_EVENT, receiveContext);
        observer.observe(section);

        return () => {
            section.removeEventListener(APPOINTMENT_LINK_EVENT, receiveContext);
            observer.disconnect();
            cancelScroll.current?.();
        };
    }, [pathname, clearContext]);

    return {
        formRef,
        context: active?.pathname === pathname ? active.context : undefined,
        clearContext,
    };
}
