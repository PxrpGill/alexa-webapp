/** biome-ignore-all lint/performance/noImgElement: <explanation> */

import type { SuccessFormProps } from '../../types/appointment-scheduling.types';

import css from './index.module.css';

export default function SuccessForm({ className, isOpen }: SuccessFormProps) {
    return (
        <article className={`${css.root} ${className} ${isOpen && css.open}`}>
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
        </article>
    );
}
