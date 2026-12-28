/* config-pub.js — pub de l'app (kit « Socle PWA » 2.1). Aucun secret : tout est public.
   Aucune app sans revenu : l'app est gratuite, le bandeau est donc allumé d'office. Voir pub.js et le README (Publicité).
   Seulement Exercices et Suivi : jamais dans le lecteur de séance, sur une alerte, la sécurité, les urgences ni la saisie. */
window.PUB_CONFIG = Object.freeze({
  ACTIVE: true,
  /* Écrans qu'on consulte seulement (1er morceau de l'adresse #/…, '' = accueil). Jamais de saisie, de séance ni d'alerte. */
  ECRANS: ['exercices', 'suivi'],
  /* Bandeaux « maison » vers tes autres apps (un par ouverture, à tour de rôle) : mets leurs vraies adresses avant de publier.
     Dans l'app mobile, l'Atelier les remplace par une bannière AdMob, après le consentement de Google (UMP). */
  PUBS: [
    { texte: "Respiraly : quelques minutes de respiration guidée pour souffler.", lien: 'https://respiraly.pages.dev/' },
    { texte: "Cairn : tes randonnées sur la carte IGN, même hors ligne.", lien: 'https://cairn.pages.dev/' }
  ]
});
