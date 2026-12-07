import en from './locales/en.json';
import fr from './locales/fr.json';

export const pcgl = { en, fr };

export type PcglLocale = keyof typeof pcgl;
