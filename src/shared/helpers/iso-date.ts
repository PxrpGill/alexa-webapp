export const isoDate = (
    value: string | null | undefined
): string | undefined => {
    if (!value || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}.*)?$/.test(value)) return;

    const day = value.slice(0, 10);
    const calendarDate = new Date(`${day}T00:00:00Z`);
    if (
        !Number.isFinite(calendarDate.getTime()) ||
        calendarDate.toISOString().slice(0, 10) !== day
    )
        return;
    if (value === day) return day;

    const timestamp = new Date(value);
    if (Number.isFinite(timestamp.getTime())) return timestamp.toISOString();
};
