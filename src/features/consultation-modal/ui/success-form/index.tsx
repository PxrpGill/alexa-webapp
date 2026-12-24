/** biome-ignore-all lint/performance/noImgElement: <explanation> */

import type { ConsultationSuccessFormProps } from '../../types/consultation-modal.props';

import css from './index.module.css';

export default function SuccessForm({
    isOpen,
    className,
}: ConsultationSuccessFormProps) {
    return (
        <div className={`${css.root} ${isOpen && css.open} ${className}`}>
            <img
                src="/system/alexik.png"
                alt="Алексик — талисман клиники"
                className={css.logo}
                width={296}
                height={386}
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
