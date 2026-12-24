import type { Metadata } from 'next';

import ErrorPage from '@/views/error-page';
import PageFrame from '@/widgets/layout/ui/page-frame';

export const metadata: Metadata = {
    title: 'Страница не найдена',
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <PageFrame>
            <ErrorPage status={404} />
        </PageFrame>
    );
}
