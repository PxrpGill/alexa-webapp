'use client';

import type { MouseEvent } from 'react';

import { useLayoutContext } from '../config/layout-context';
import type { SiteButtonProps } from '../types/button.types';
import type { LeadContext } from '../types/lead-context.types';

import { handleSectionScroll } from './handle-section-scroll';

export const useSiteButtonProps = (
    button?: SiteButtonProps,
    context?: LeadContext
) => {
    const { openConsultationModal, openAppointmentModal, openDMSModal } =
        useLayoutContext();

    if (!button) return {};

    if (button.isOpenConsultationModal)
        return { onClick: () => openConsultationModal(context) };

    if (button.isOpenDMSModal) return { onClick: () => openDMSModal(context) };

    if (button.isOpenFeedbackModal)
        return { onClick: () => openAppointmentModal(context) };

    if (button.href?.startsWith('#'))
        return {
            href: button.href,
            onClick: (event: MouseEvent<HTMLElement>) =>
                handleSectionScroll(event, context),
        };

    return {
        href: button.href ?? '#',
        target: button.target ?? '_self',
    };
};
