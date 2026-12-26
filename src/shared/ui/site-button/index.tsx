'use client';

import { useSiteButtonProps } from '@/shared/helpers/define-site-button-props';
import type {
    ButtonComponentProps,
    SiteButtonProps,
} from '@/shared/types/button.types';
import type { LeadContext } from '@/shared/types/lead-context.types';
import Button from '@/shared/ui/button';

export default function SiteButton({
    button,
    context,
    ...props
}: Omit<ButtonComponentProps, 'href' | 'target' | 'onClick'> & {
    button: SiteButtonProps;
    context?: LeadContext;
}) {
    const action = useSiteButtonProps(button, context);

    return <Button {...props} {...action} />;
}
