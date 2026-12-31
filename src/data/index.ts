import type { Lang, SiteCopy } from './types';
import { es } from './es';
import { en } from './en';

export const content: Record<Lang, SiteCopy> = { es, en };

export type { Lang, SiteCopy };
