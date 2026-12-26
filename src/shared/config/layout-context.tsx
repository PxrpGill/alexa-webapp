'use client';

import {
    createContext,
    type PropsWithChildren,
    useCallback,
    useContext,
    useEffect,
    useState,
} from 'react';

import { normalizeLeadTitle } from '../helpers/normalize-lead-title';
import {
    type BranchType,
    useSetBranchInCookies,
} from '../hooks/set-branch-in-cookies';
import { useMediaQuery } from '../hooks/use-media-query';
import type { LeadContext } from '../types/lead-context.types';

import { MEDIA_QUERIES } from './use-media-query.constants';

type LayoutContextType = {
    isMenuOpen: boolean;
    toggleMenuOpen: (arg: boolean) => void;

    isConsultationModalOpen: boolean;
    consultationContext?: LeadContext;
    openConsultationModal: (context?: LeadContext) => void;
    closeConsultationModal: () => void;

    isAppointmentModalOpen: boolean;
    appointmentContext?: LeadContext;
    openAppointmentModal: (context?: LeadContext) => void;
    closeAppointmentModal: () => void;

    currentBranch?: BranchType;

    isDMSModalOpen: boolean;
    dmsContext?: LeadContext;
    openDMSModal: (context?: LeadContext) => void;
    closeDMSModal: () => void;
};

export const LayoutContext = createContext<LayoutContextType | undefined>(
    undefined
);

function useLeadModal() {
    const [opening, setOpening] = useState<{ context?: LeadContext }>();
    const open = useCallback((context?: LeadContext) => {
        setOpening({
            context: context && {
                ...context,
                title: normalizeLeadTitle(context.title),
            },
        });
    }, []);
    const close = useCallback(() => setOpening(undefined), []);

    return {
        isOpen: opening !== undefined,
        context: opening?.context,
        open,
        close,
    };
}

export const LayoutProvider = ({ children }: PropsWithChildren) => {
    const [isMenuOpen, toggleMenuOpen] = useState<boolean>(false);
    const consultation = useLeadModal();
    const appointment = useLeadModal();
    const dms = useLeadModal();
    const isMobile = useMediaQuery(MEDIA_QUERIES.mobile);
    const currentBranch = useSetBranchInCookies();

    const toggleMenuClose = useCallback(() => {
        if (!isMobile) toggleMenuOpen(false);
    }, [isMobile]);

    useEffect(() => {
        window.addEventListener('resize', toggleMenuClose);

        return () => {
            window.removeEventListener('resize', toggleMenuClose);
        };
    }, [toggleMenuClose]);

    const handleMenuOpen = useCallback((arg: boolean) => {
        toggleMenuOpen(arg);
    }, []);

    return (
        <LayoutContext.Provider
            value={{
                isMenuOpen,
                toggleMenuOpen: handleMenuOpen,
                isConsultationModalOpen: consultation.isOpen,
                consultationContext: consultation.context,
                openConsultationModal: consultation.open,
                closeConsultationModal: consultation.close,
                isAppointmentModalOpen: appointment.isOpen,
                appointmentContext: appointment.context,
                openAppointmentModal: appointment.open,
                closeAppointmentModal: appointment.close,
                currentBranch,
                isDMSModalOpen: dms.isOpen,
                dmsContext: dms.context,
                openDMSModal: dms.open,
                closeDMSModal: dms.close,
            }}
        >
            {children}
        </LayoutContext.Provider>
    );
};

export const useLayoutContext = () => {
    const context = useContext(LayoutContext);

    if (!context) throw new Error('Оберните рабочую область LayoutProvider');

    return context;
};
