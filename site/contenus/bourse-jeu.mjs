// Portefeuille fictif : dix vraies années de Bourse, de 2016 à 2025.
// Variation du cours sur l'année civile, en euros à Paris, sans les dividendes. Relevé du 27/12/2026 :
//   CAC 40 : boerse.de, clôtures annuelles · entreprises : MarketScreener, variations annuelles.
//   LVMH recoupé avec les rapports annuels 2024 et 2025 de l'entreprise (2022 à 2025).
// Règle de choix : une grande entreprise cotée à Paris par secteur, présentée par ordre alphabétique. Aucun partenariat.
// À compléter chaque mois de janvier : ajouter l'année écoulée à toutes les lignes, puis au texte de la page.
import { livretA, inflation as prix } from "./courbes.mjs";
export const releve = "décembre 2026";
export const annees = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
const cours = {
  cac40: [4.86, 9.26, -10.95, 26.37, -7.14, 28.85, -9.5, 16.52, -2.15, 10.42],
  lvmh: [25.19, 35.28, 5.22, 60.42, 23.35, 42.3, -6.48, 7.9, -13.37, 1.49],
  renault: [-8.77, -0.71, -34.99, -22.68, -15.22, -14.58, 2.39, 18, 27.49, -24.72],
  sanofi: [-2.16, -6.57, 5.3, 18.45, -12.18, 12.55, 1.42, -0.09, 4.43, -11.76],
  totalenergies: [18.07, -5.49, 0.29, 6.54, -28.25, 26.43, 31.41, 5.03, -13.36, 4.16],
};
// Livret A : taux moyen de l'année, au prorata des mois où chaque taux s'est appliqué.
export const livretMoyen = (an) => { let s = 0; for (let m = 1; m <= 12; m++) { const j = `${an}-${String(m).padStart(2, "0")}-01`; s += livretA.filter(([d]) => d <= j).at(-1)[1]; } return Math.round((s / 12) * 100) / 100; };
// Nom, description, variation de chaque année, part de départ
export const supports = [
  ["Livret A", "Une somme disponible, garantie par l'État. Taux moyen de l'année.", annees.map(livretMoyen), 40],
  ["CAC 40", "L'indice de quarante grandes entreprises cotées à Paris.", cours.cac40, 30],
  ["LVMH", "Le luxe. Une seule entreprise.", cours.lvmh, 5],
  ["Renault", "L'automobile. Une seule entreprise.", cours.renault, 5],
  ["Sanofi", "La santé. Une seule entreprise.", cours.sanofi, 10],
  ["TotalEnergies", "L'énergie. Une seule entreprise.", cours.totalenergies, 10],
];
export const inflation = annees.map((a) => prix.find(([x]) => x === a)[1]);
export const evenements = {
  2016: "Le Royaume-Uni vote sa sortie de l'Union européenne. Les Bourses plongent, puis remontent.",
  2017: "La croissance revient en zone euro. L'année est calme.",
  2018: "Les tensions commerciales entre les États-Unis et la Chine pèsent sur l'automne.",
  2019: "Les banques centrales baissent leurs taux. Les marchés montent presque sans pause.",
  2020: "La pandémie de Covid-19 fait chuter les marchés en mars. Le rebond suit.",
  2021: "Les économies rouvrent et les profits repartent.",
  2022: "La guerre en Ukraine, l'inflation et la hausse des taux font reculer les marchés.",
  2023: "L'inflation ralentit. Les marchés reprennent confiance.",
  2024: "L'Assemblée nationale est dissoute en juin. Paris reste à la traîne.",
  2025: "Les droits de douane américains font chuter les cours au printemps, avant un rebond.",
};
