import type { MouseEvent } from 'react';

import { APPOINTMENT_ID } from '../config/global-constants.constants';
import type { LeadContext } from '../types/lead-context.types';

export const APPOINTMENT_LINK_EVENT = 'appointment-link';

export const handleSectionScroll = (
    e: MouseEvent<HTMLElement>,
    context?: LeadContext
) => {
    e.preventDefault();

    const id = e.currentTarget.getAttribute('href')?.slice(1);
    if (!id) return;

    const section = document.getElementById(id);
    if (id === APPOINTMENT_ID.source) {
        section?.dispatchEvent(
            new CustomEvent(APPOINTMENT_LINK_EVENT, { detail: context })
        );
    }

    section?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
    });
};
