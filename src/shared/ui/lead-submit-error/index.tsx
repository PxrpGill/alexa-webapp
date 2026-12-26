import css from './index.module.css';

export default function LeadSubmitError() {
    return (
        <p role="alert" className={css.root}>
            Не удалось отправить заявку. Попробуйте ещё раз.
        </p>
    );
}
