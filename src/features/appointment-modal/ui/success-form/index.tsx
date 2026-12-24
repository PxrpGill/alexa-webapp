/** biome-ignore-all lint/performance/noImgElement: <explanation> */

import type { AppointmentSuccessFormProps } from '../../types/appointment-modal.types';

import css from './index.module.css';

export default function SuccessForm({
    isOpen,
    className,
}: AppointmentSuccessFormProps) {
    return (
        <div className={`${css.root} ${isOpen && css.open} ${className}`}>
            <img
                src="/system/alexik.png"
                alt="Алексик — талисман клиники"
                className={css.logo}
                width={345}
                height={450}
                loading="lazy"
                decoding="async"
            />
            <p className={css.title}>Заявка успешно отправлена!</p>
            <p className={css.description}>
                В&nbsp;скором времени наши администраторы свяжутся с&nbsp;вами
            </p>
        </div>
    );
}
