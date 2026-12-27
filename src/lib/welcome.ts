/** Lógica pura de la bienvenida (S-14). */
import type { CvLang } from './cv';

/** Español si el navegador está en cualquier variante de español; si no, inglés. */
export const welcomeLang = (browserLanguage: string | undefined): CvLang => (/^es(-|$)/i.test(browserLanguage ?? '') ? 'es' : 'en');
