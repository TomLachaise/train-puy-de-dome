// ============================================================
//  HORAIRES DU PANORAMIQUE DES DÔMES  (relevés le 4 décembre 2026)
//  Source : https://www.panoramiquedesdomes.fr/horaires-tarifs/
//  Pour mettre à jour : modifier seulement ce bloc.
// ============================================================

// Jours de la semaine : 0 = dimanche, 1 = lundi, ... 6 = samedi
const MER_A_DIM = [3, 4, 5, 6, 0];
const TOUS_LES_JOURS = [0, 1, 2, 3, 4, 5, 6];

// Une période = des dates, des jours d'ouverture, et deux "rythmes" :
//   montee   : départs de la gare du bas
//   descente : départs du sommet
// Chaque rythme = premier départ, dernier départ, minutes entre deux trains.
const PERIODES = [
  {
    du: "2026-11-21", au: "2026-12-18",
    jours: MER_A_DIM,
    montee:   { premier: "10:00", dernier: "17:00", toutesLes: 60 },
    descente: { premier: "10:30", dernier: "17:30", toutesLes: 60 },
  },
  {
    du: "2026-12-19", au: "2027-01-04",
    jours: TOUS_LES_JOURS,
    montee:   { premier: "10:00", dernier: "17:00", toutesLes: 30 },
    descente: { premier: "10:30", dernier: "17:30", toutesLes: 30 },
  },
];

// Jours particuliers : ils remplacent la période normale ce jour-là.
const JOURS_SPECIAUX = {
  "2026-12-24": {
    montee:   { premier: "10:00", dernier: "15:00", toutesLes: 30 },
    descente: { premier: "10:30", dernier: "15:30", toutesLes: 30 },
  },
  "2026-12-25": "ferme",
};

// Fermetures pour maintenance (dates incluses). Ajouter celles de 2027 quand connues.
const FERMETURES = [
  { du: "2026-11-16", au: "2026-11-20" },
];

// Hors de toute période connue : rythme d'hiver habituel, affiché "à confirmer".
const PAR_DEFAUT = {
  jours: MER_A_DIM,
  montee:   { premier: "10:00", dernier: "17:00", toutesLes: 60 },
  descente: { premier: "10:30", dernier: "17:30", toutesLes: 60 },
  aConfirmer: true,
};
