/** biome-ignore-all lint/suspicious/noArrayIndexKey: intentional suppression */
/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

'use client';

import Link from 'next/link';

import LogoSvg from '@/public/icons/logo.svg';
import MaxSVG from '@/public/icons/max.svg';
import TelegramSVG from '@/public/icons/telegram.svg';
import WhatsappSVG from '@/public/icons/whatsapp.svg';
import {
    MAX,
    TELEGRAM,
    WHATSAPP,
} from '@/shared/config/global-constants.constants';
import { useLayoutContext } from '@/shared/config/layout-context';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { BRANCH_COOKIES_VALUES } from '@/shared/hooks/set-branch-in-cookies';
import Button from '@/shared/ui/button';
import { FOOTER_DOCUMENTS_NAVIGATION } from '@/widgets/layout/models/footer.constants';

import css from './index.module.css';

export default function StartPart() {
    const { currentBranch, openConsultationModal } = useLayoutContext();

    return (
        <div className={css.root}>
            <Link
                href={
                    currentBranch === BRANCH_COOKIES_VALUES.landyshevaya
                        ? SITE_NAVIGATION.landyshevayaBase
                        : SITE_NAVIGATION.volkovaBase
                }
                className={css.baseLink}
                aria-label="Перейти на главную"
            >
                <LogoSvg className={css.logo} />
            </Link>
            <div className={css.contacts}>
                <a
                    href={TELEGRAM}
                    target="_blank"
                    rel="noopener"
                    aria-label="Перейти в телеграм"
                    className={css.contactLink}
                >
                    <TelegramSVG className={css.icon} />
                </a>
                <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener"
                    aria-label="Перейти в Whatsapp"
                    className={css.contactLink}
                >
                    <WhatsappSVG className={css.icon} />
                </a>
                <a
                    href={MAX}
                    target="_blank"
                    rel="noopener"
                    aria-label="Перейти в MAX"
                    className={css.contactLink}
                >
                    <MaxSVG className={css.icon} />
                </a>
            </div>
            <nav className={css.links}>
                <ul className={css.list}>
                    <li>
                        <Button
                            onClick={() =>
                                openConsultationModal({ source: 'footer' })
                            }
                        >
                            Получить консультацию
                        </Button>
                    </li>
                    {FOOTER_DOCUMENTS_NAVIGATION.map((document, index) => (
                        <li key={index} className={css.paragraph}>
                            <Link
                                className={css.link}
                                href={document.href}
                                dangerouslySetInnerHTML={{
                                    __html: document.title ?? '',
                                }}
                            />
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}
