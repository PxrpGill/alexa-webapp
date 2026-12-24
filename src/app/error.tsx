'use client';

import ErrorPage from '@/views/error-page';
import PageChrome from '@/widgets/layout/ui/page-chrome';

export default function CustomError() {
    return (
        <PageChrome>
            <ErrorPage status={500} />
        </PageChrome>
    );
}
