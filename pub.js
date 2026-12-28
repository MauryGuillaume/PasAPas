/* pub.js — bandeau de pub discret (kit « Socle PWA » 2.1 : aucune app sans revenu).
   Réglages dans config-pub.js (window.PUB_CONFIG), chargé avant ce fichier :
     ACTIVE    true : bandeau allumé (d'office pour une app sans abonnement)
     ECRANS    écrans où il peut paraître : 1er morceau de l'adresse (#/notes/12 → 'notes', accueil → '').
               Jamais un écran de saisie, de paiement, de séance en cours ou d'alerte.
     PUBS      bandeaux « maison » [{ texte, lien }] : tes autres apps, un par ouverture de l'app, à tour de rôle
     CONTENEUR id de la zone des écrans (défaut 'vue')
   Le bandeau se pose en bas de l'écran, après son contenu : il ne cache rien et ne bouge rien.
   Sur le web : un simple lien, aucune régie, aucun traceur, aucun cookie, donc pas de bandeau de consentement.
   Dans l'app mobile, l'Atelier (Apps mobiles › Fonctions › Publicité) le remplace par une bannière AdMob,
   après le formulaire de consentement de Google (UMP, obligatoire en Europe) : rien à changer ici. */
(function () {
  'use strict';
  var C = window.PUB_CONFIG || {};
  var pubs = (C.PUBS || []).filter(function (p) { return p && p.texte && /^https:\/\//.test(p.lien || ''); });
  var ecrans = C.ECRANS || [];
  if (!C.ACTIVE || !pubs.length || !ecrans.length) return;

  // Un bandeau par ouverture de l'app, à tour de rôle
  var i = 0;
  try { i = (Number(localStorage.getItem('pub_index')) || 0) + 1; localStorage.setItem('pub_index', String(i)); } catch (e) { /* stockage refusé : le premier */ }
  var p = pubs[i % pubs.length];

  var cle = function () { return location.hash.replace(/^#\/?/, '').split(/[/?]/)[0]; };
  var bandeau = document.createElement('aside');
  bandeau.className = 'pub';
  bandeau.setAttribute('data-pub', '');
  bandeau.setAttribute('aria-label', 'Publicité');
  var pastille = document.createElement('span');
  pastille.className = 'pub-pastille';
  pastille.textContent = 'Pub';
  var lien = document.createElement('a');
  lien.href = p.lien;
  lien.target = '_blank';
  lien.rel = 'noopener';
  lien.textContent = p.texte;
  bandeau.appendChild(pastille);
  bandeau.appendChild(lien);

  function placer() {
    var vue = document.getElementById(C.CONTENEUR || 'vue');
    if (!vue) return;
    var ok = ecrans.indexOf(cle()) >= 0;
    if (ok && bandeau.parentNode !== vue) vue.appendChild(bandeau);
    else if (ok && vue.lastElementChild !== bandeau) vue.appendChild(bandeau);   // l'écran a ajouté du contenu : le bandeau reste en bas
    else if (!ok && bandeau.parentNode) bandeau.parentNode.removeChild(bandeau);
  }
  var prevu = false;
  function plusTard() { if (prevu) return; prevu = true; requestAnimationFrame(function () { prevu = false; placer(); }); }

  function demarrer() {
    var vue = document.getElementById(C.CONTENEUR || 'vue');
    if (!vue) return;
    // L'écran se redessine (innerHTML) : on repose le bandeau après lui
    new MutationObserver(plusTard).observe(vue, { childList: true });
    window.addEventListener('hashchange', plusTard);
    placer();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
  window.PUB = { placer: placer, actif: true };
})();
