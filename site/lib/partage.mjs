// Image de partage (1200 × 630) de chaque page : même nom de fichier pour la page et pour le script qui la dessine.
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
const DOSSIER = resolve(import.meta.dirname, "../src/assets/partage");
export const VERSION = 1; // à augmenter quand le dessin change
export const clePartage = (p) => (p.partageTexte ? createHash("sha256").update(JSON.stringify([VERSION, p.partageTexte, p.notion?.chiffres[0] ?? null, p.notion?.episode?.dossier ?? null, p.partageCle ?? null])).digest("hex").slice(0, 12) : null);
export const fichierPartage = (cle) => resolve(DOSSIER, `${cle}.jpg`);
// Résumé d'une notion en une image (1080 × 1350), à télécharger ou à partager.
const RESUMES = resolve(import.meta.dirname, "../src/assets/resumes");
export const VERSION_RESUME = 3;
export const cleResume = (n) => `${n.slug}-${createHash("sha256").update(JSON.stringify([VERSION_RESUME, n.nom, n.definition, n.chiffres, n.aSavoir, n.sources, n.verifie])).digest("hex").slice(0, 8)}`;
export const fichierResume = (cle) => resolve(RESUMES, `${cle}.jpg`);
export const cheminResume = (n) => { const c = cleResume(n); return existsSync(fichierResume(c)) ? `/assets/resumes/${c}.jpg` : null; };
export const cheminPartage = (p) => { const c = clePartage(p); return c && existsSync(fichierPartage(c)) ? `/assets/partage/${c}.jpg` : undefined; };
