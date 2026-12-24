// ============================================================
//  CALCUL DU PROCHAIN TRAIN
//  Utilise les tableaux de l'étape 1 (PERIODES, JOURS_SPECIAUX,
//  FERMETURES, PAR_DEFAUT). Tout est en heure du téléphone.
// ============================================================

// Date -> "AAAA-MM-JJ" en heure locale (pas en UTC, sinon décalage la nuit).
function cleDuJour(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const j = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + j;
}

// "10:30" -> 630 (minutes depuis minuit)
function enMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

// Un rythme -> liste des heures de départ en minutes.
// { premier: "10:00", dernier: "11:00", toutesLes: 30 } -> [600, 630, 660]
function listeDeparts(rythme) {
  const liste = [];
  for (let t = enMinutes(rythme.premier); t <= enMinutes(rythme.dernier); t += rythme.toutesLes) {
    liste.push(t);
  }
  return liste;
}

// Horaires d'un jour donné, ou null si le train ne circule pas ce jour-là.
// Ordre de priorité : fermeture > jour spécial > période > par défaut.
// Les dates "AAAA-MM-JJ" se comparent directement comme du texte.
function horairesDuJour(d) {
  const cle = cleDuJour(d);

  if (FERMETURES.some(f => cle >= f.du && cle <= f.au)) return null;

  const special = JOURS_SPECIAUX[cle];
  if (special === "ferme") return null;
  if (special) return { montee: special.montee, descente: special.descente, aConfirmer: false };

  const periode = PERIODES.find(p => cle >= p.du && cle <= p.au) || PAR_DEFAUT;
  if (!periode.jours.includes(d.getDay())) return null;
  return {
    montee: periode.montee,
    descente: periode.descente,
    aConfirmer: Boolean(periode.aConfirmer),
  };
}

// Prochain départ dans un sens ("montee" ou "descente") à partir de "maintenant".
// Renvoie { depart: Date, aConfirmer, autreJour } ou null si rien sur 60 jours.
// Un train de 10:00 est encore affiché à 10:00:59 ; il disparaît à 10:01:00.
function prochainDepart(maintenant, sens) {
  const minuteActuelle = maintenant.getHours() * 60 + maintenant.getMinutes();

  for (let decalage = 0; decalage < 60; decalage++) {
    // Midi du jour testé : évite les surprises au changement d'heure.
    const jour = new Date(maintenant.getFullYear(), maintenant.getMonth(),
                          maintenant.getDate() + decalage, 12, 0, 0);
    const h = horairesDuJour(jour);
    if (!h) continue;

    for (const t of listeDeparts(h[sens])) {
      if (decalage === 0 && t < minuteActuelle) continue;
      const depart = new Date(jour.getFullYear(), jour.getMonth(), jour.getDate(),
                              Math.floor(t / 60), t % 60, 0);
      return { depart, aConfirmer: h.aConfirmer, autreJour: decalage > 0 };
    }
  }
  return null;
}
