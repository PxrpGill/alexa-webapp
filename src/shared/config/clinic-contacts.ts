import { SITE_NAVIGATION } from './site-navigation';

export const CLINIC_EMAIL = 'oooalexa@bk.ru';
export const CLINIC_REGION = 'Ростовская область';

const weekdays = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
] as const;

export const BRANCH_CONTACTS = {
    landyshevaya: {
        path: SITE_NAVIGATION.landyshevayaBase,
        locality: 'Поселок Янтарный',
        title: 'ул. Ландышевая, д.&nbsp;104',
        phone: '+7 (918) 555-02-96',
        cords: [47.286561, 39.828901] satisfies [number, number],
        weekdayHours: { dayOfWeek: weekdays, opens: '09:00', closes: '19:00' },
        saturdayHours: {
            dayOfWeek: ['Saturday'],
            opens: '09:00',
            closes: '18:00',
        },
    },
    volkova: {
        path: SITE_NAVIGATION.volkovaBase,
        locality: 'Ростов-на-Дону',
        title: 'ул. Волкова, д.&nbsp;22',
        phone: '+7 (918) 550-12-24',
        cords: [47.283248, 39.720142] satisfies [number, number],
        weekdayHours: { dayOfWeek: weekdays, opens: '09:00', closes: '18:00' },
        saturdayHours: undefined,
    },
};

export function mapBranchContacts(key: keyof typeof BRANCH_CONTACTS) {
    const { locality, title, phone, cords, weekdayHours, saturdayHours } =
        BRANCH_CONTACTS[key];
    const display = (time: string) => time.replace(/^0/, '');
    const weekdayText = `Пн - пт&nbsp;с&nbsp;${display(weekdayHours.opens)} до&nbsp;${display(weekdayHours.closes)}`;
    const workSchedule = saturdayHours
        ? `${weekdayText}, суббота с&nbsp;${display(saturdayHours.opens)} до&nbsp;${display(saturdayHours.closes)}`
        : weekdayText;
    return { locality, title, phone, cords, workSchedule };
}
