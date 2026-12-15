import type { Lang } from './i18n/ui';

/**
 * Pack entreprises : les interrupteurs du site.
 *
 * Passez une valeur à `true`, poussez sur main, et le site se reconstruit avec :
 *  - recrutement : bandeau « ouvert aux opportunités », page Entreprises (poste recherché,
 *    études de cas), page CV imprimable et CV PDF téléchargeables (FR / EN).
 *  - prestations : offre de prestations sur devis sur la page Entreprises.
 *
 * Tout est à `false` : le site est exactement celui d'aujourd'hui (ni page, ni lien, ni sitemap).
 * Les textes se modifient dans src/data/entreprises.ts.
 *
 * Pour tester en local sans toucher à ce fichier : PACK=recrutement,prestations npm run dev
 */
const fromEnv = (process.env.PACK ?? '').split(',').map((s) => s.trim());

export const pack = {
  recrutement: false || fromEnv.includes('recrutement'),
  prestations: false || fromEnv.includes('prestations'),
  /** Date à partir de laquelle vous êtes disponible (affichée dans le bandeau et la page). */
  disponibilite: { fr: 'février 2027', en: 'February 2027' } satisfies Record<Lang, string>,
};

export const packActive = pack.recrutement || pack.prestations;

/** Remplace {date} par la date de disponibilité dans un texte. */
export const withDate = (lang: Lang, text: string) => text.replaceAll('{date}', pack.disponibilite[lang]);

/** Variante de texte selon les interrupteurs actifs : 'hire', 'services' ou 'both'. */
export const packMode = pack.recrutement && pack.prestations ? 'both' : pack.recrutement ? 'hire' : 'services';

/** Pages générées par le pack (vide quand tout est désactivé). */
export const packPages = () => [
  ...(packActive ? [{ params: { pack: 'companies' } }] : []),
  ...(pack.recrutement ? [{ params: { pack: 'cv' } }] : []),
];
