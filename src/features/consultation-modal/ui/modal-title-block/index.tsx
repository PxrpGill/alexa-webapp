/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

import { CONSULTATION_MODAL_TITLE_BLOCK } from '../../models/consultation-modal.constants';

import css from './index.module.css';

export default function ModalTitleBlock({
    selectedService,
}: {
    selectedService?: string;
}) {
    return (
        <div className={css.root}>
            <h2
                dangerouslySetInnerHTML={{
                    __html: CONSULTATION_MODAL_TITLE_BLOCK.title,
                }}
                className={css.title}
            />
            <p
                dangerouslySetInnerHTML={{
                    __html: CONSULTATION_MODAL_TITLE_BLOCK.description,
                }}
                className={css.description}
            />
            {selectedService && (
                <p className={css.description}>
                    Выбранная услуга: {selectedService}
                </p>
            )}
        </div>
    );
}
