export type LeadSource =
    | 'price_card'
    | 'hero'
    | 'cta'
    | 'doctor_card'
    | 'header'
    | 'footer'
    | 'inline_form';

export type LeadContext = {
    title?: string;
    source?: LeadSource;
    entity_id?: string;
};
