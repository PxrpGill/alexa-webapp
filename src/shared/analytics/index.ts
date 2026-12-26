export const GOALS = {
    lead: 'lead_success',
    appointment: 'appointment_success',
    consultation: 'consultation_success',
    dms: 'dms_success',
    promotion: 'promotion_success',
} as const;

export type Goal = (typeof GOALS)[keyof typeof GOALS];
export type LeadGoal = Exclude<Goal, 'lead_success'>;

export function reachGoal(goal: Goal): void {
    const counterId = process.env.NEXT_PUBLIC_YA_METRIKA_ID?.trim();
    if (!counterId || typeof window === 'undefined') return;
    try {
        const ym = (
            window as Window & {
                ym?: (id: string, method: 'reachGoal', goal: Goal) => void;
            }
        ).ym;
        ym?.(counterId, 'reachGoal', goal);
    } catch {
        // Analytics must never interrupt a successful submission.
    }
}

export async function submitWithGoals<T>(
    submit: () => Promise<T>,
    goal: LeadGoal
): Promise<T> {
    const result = await submit();
    reachGoal(GOALS.lead);
    reachGoal(goal);
    return result;
}
