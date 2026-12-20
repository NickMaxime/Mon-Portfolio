'use strict'; // Mode strict : détecte plus d'erreurs
// Ce fichier utilise la fonction t() définie dans i18n.js (chargé avant).

/* 1. MENU MOBILE */
function initialiserMenu() {
  const bouton = document.getElementById('burger');
  const menu = document.getElementById('menu');
  if (!bouton || !menu) return;

  function basculer(ouvrir) {
    menu.classList.toggle('est-ouvert', ouvrir);
    bouton.setAttribute('aria-expanded', String(ouvrir));
    bouton.setAttribute('aria-label', t(ouvrir ? 'nav.fermer' : 'nav.ouvrir'));
  }

  bouton.addEventListener('click', function () {
    basculer(!menu.classList.contains('est-ouvert'));
  });
  menu.addEventListener('click', function (e) { // Ferme le menu après le choix d'un lien
    if (e.target.closest('a')) basculer(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('est-ouvert')) {
      basculer(false);
      bouton.focus();
    }
  });
  document.addEventListener('langchange', function () { // Garde le libellé dans la bonne langue
    basculer(menu.classList.contains('est-ouvert'));
  });
}

/* 2. ANNÉE AUTOMATIQUE */
function initialiserAnnee() {
  const zone = document.getElementById('annee');
  if (zone) zone.textContent = new Date().getFullYear();
}

/* 3. OMBRE DE L'EN-TÊTE AU DÉFILEMENT */
function initialiserEntete() {
  const entete = document.querySelector('.header');
  if (!entete) return;
  function maj() { entete.classList.toggle('header--defile', window.scrollY > 8); }
  window.addEventListener('scroll', maj, { passive: true });
  maj();
}

/* 4. FILTRES DE LA PAGE PROJETS */
function initialiserFiltres() {
  const barre = document.getElementById('filtres');
  if (!barre) return;
  const boutons = barre.querySelectorAll('.filtre');
  const etudes = document.querySelectorAll('.etude');
  const statut = document.getElementById('filtres-statut');
  let visibles = etudes.length;

  function annoncer() { if (statut) statut.textContent = t('f.statut', { n: visibles }); }

  barre.addEventListener('click', function (e) {
    const bouton = e.target.closest('.filtre');
    if (!bouton) return;
    const choix = bouton.dataset.filtre;

    boutons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === bouton)); });
    visibles = 0;
    etudes.forEach(function (etude) {
      const afficher = choix === 'tous' || etude.dataset.categories.split(' ').includes(choix);
      etude.hidden = !afficher;
      if (afficher) visibles += 1;
    });
    annoncer();
  });
}

/* 5. VALIDATION DU FORMULAIRE */
const MOTIF_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LONGUEUR_MIN_MESSAGE = 20;
const EMAIL_DESTINATAIRE = 'nicktchuenkam@gmail.com'; // Adresse qui reçoit les messages

function afficherErreur(champ, cle, valeurs) {
  const zone = document.getElementById('erreur-' + champ.id);
  champ.setAttribute('aria-invalid', 'true');
  champ.closest('.champ').classList.add('champ--invalide');
  champ.dataset.cleErreur = cle;
  champ.dataset.valeursErreur = JSON.stringify(valeurs || {});
  if (zone) zone.textContent = t(cle, valeurs);
}

function effacerErreur(champ) {
  const zone = document.getElementById('erreur-' + champ.id);
  champ.removeAttribute('aria-invalid');
  champ.closest('.champ').classList.remove('champ--invalide');
  if (zone) zone.textContent = '';
}

function verifierChamp(champ) { // Renvoie true si le champ est valide
  const valeur = champ.value.trim();
  effacerErreur(champ);

  if (champ.id === 'nom' && valeur === '') { afficherErreur(champ, 'err.nom'); return false; }
  if (champ.id === 'email') {
    if (valeur === '') { afficherErreur(champ, 'err.email.vide'); return false; }
    if (!MOTIF_EMAIL.test(valeur)) { afficherErreur(champ, 'err.email.format'); return false; }
  }
  if (champ.id === 'sujet' && valeur === '') { afficherErreur(champ, 'err.sujet'); return false; }
  if (champ.id === 'message') {
    if (valeur === '') { afficherErreur(champ, 'err.message.vide'); return false; }
    if (valeur.length < LONGUEUR_MIN_MESSAGE) {
      afficherErreur(champ, 'err.message.court', { n: valeur.length, min: LONGUEUR_MIN_MESSAGE });
      return false;
    }
  }
  return true;
}

function initialiserFormulaire() {
  const formulaire = document.getElementById('form-contact');
  if (!formulaire) return;
  const retour = document.getElementById('retour-formulaire');
  const champs = formulaire.querySelectorAll('[required]');

  champs.forEach(function (champ) {
    champ.addEventListener('blur', function () { verifierChamp(champ); });
    champ.addEventListener('input', function () {
      if (champ.getAttribute('aria-invalid') === 'true') verifierChamp(champ);
    });
  });

  // Quand on change de langue, les erreurs affichées sont retraduites
  document.addEventListener('langchange', function () {
    champs.forEach(function (champ) {
      if (champ.getAttribute('aria-invalid') === 'true') {
        document.getElementById('erreur-' + champ.id).textContent =
          t(champ.dataset.cleErreur, JSON.parse(champ.dataset.valeursErreur || '{}'));
      }
    });
    if (retour.dataset.etat) retour.textContent = t(retour.dataset.etat);
  });

  formulaire.addEventListener('submit', function (e) {
    e.preventDefault();
    retour.className = 'formulaire__retour';
    let premierInvalide = null;

    champs.forEach(function (champ) {
      if (!verifierChamp(champ) && !premierInvalide) premierInvalide = champ;
    });

    if (premierInvalide) {
      retour.dataset.etat = 'err.global';
      retour.textContent = t('err.global');
      retour.classList.add('formulaire__retour--erreur');
      premierInvalide.focus();
      return;
    }

    // Formulaire valide : ouvre la messagerie avec le message pré-rempli
    const donnees = new FormData(formulaire);
    const corps = donnees.get('message') + '\n\n— ' + donnees.get('nom') +
      (donnees.get('organisation') ? ' (' + donnees.get('organisation') + ')' : '') +
      '\n' + donnees.get('email');
    window.location.href = 'mailto:' + EMAIL_DESTINATAIRE +
      '?subject=' + encodeURIComponent(donnees.get('sujet')) +
      '&body=' + encodeURIComponent(corps);

    retour.dataset.etat = 'form.succes';
    retour.textContent = t('form.succes');
    retour.classList.add('formulaire__retour--succes');
    formulaire.reset();
  });
}

/* 6. ANIMATIONS AU DÉFILEMENT (apparition douce + compteurs) */
function initialiserAnimations() {
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = document.querySelectorAll('[data-reveal]');
  if (reduit || !('IntersectionObserver' in window)) { // Pas d'animation : on affiche tout
    elements.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  // Compte progressivement jusqu'à la valeur (ex. 15+) ; le texte d'origine est restauré à la fin
  function compter(el) {
    const finale = el.textContent.trim();
    const cible = parseInt(finale, 10);
    if (isNaN(cible) || String(cible) === '' || /[a-z]/i.test(finale)) return; // ignore "1er", "1st"
    const suffixe = finale.replace(String(cible), '');
    const duree = 1200;
    const debut = performance.now();
    function pas(maintenant) {
      const p = Math.min((maintenant - debut) / duree, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(cible * eased) + (p < 1 ? '' : suffixe);
      if (p < 1) requestAnimationFrame(pas);
    }
    requestAnimationFrame(pas);
  }

  const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (!entree.isIntersecting) return;
      entree.target.classList.add('visible');
      const nombre = entree.target.querySelector('.chiffre dt') || (entree.target.matches('.chiffre') ? entree.target.querySelector('dt') : null);
      if (nombre) compter(nombre);
      observateur.unobserve(entree.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(function (el) { observateur.observe(el); });
}

/* 7. LANCEMENT */
initialiserMenu();
initialiserAnnee();
initialiserEntete();
initialiserFiltres();
initialiserFormulaire();
initialiserAnimations();
