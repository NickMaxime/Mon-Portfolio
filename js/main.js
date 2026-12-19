'use strict'; // Active le mode strict (détecte plus d'erreurs)

/* 1. MENU MOBILE */
function initialiserMenu() { // Fonction qui gère l'ouverture du menu
  const bouton = document.getElementById('burger'); // Récupère le bouton burger
  const menu = document.getElementById('menu'); // Récupère le menu
  if (!bouton || !menu) return; // Sort si l'un des deux est absent

  function basculer(ouvrir) { // Fonctio qui ouvre ou ferme le menu
    menu.classList.toggle('est-ouvert', ouvrir); // Ajoute/retire la classe d'affichage
    bouton.setAttribute('aria-expanded', String(ouvrir)); // Informe les lecteurs d'écran de l'état
    bouton.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu'); // Adapte le libellé
  } 

  bouton.addEventListener('click', function () { // Au clic sur le bouton
    basculer(!menu.classList.contains('est-ouvert')); // Inverse l'état courant
  }); 

  menu.addEventListener('click', function (evenement) { // Au clic dans le menu
    if (evenement.target.closest('a')) basculer(false); // Ferme le menu après le choix d'un lien
  }); 

  document.addEventListener('keydown', function (evenement) { // À l'appui d'une touche
    if (evenement.key === 'Escape' && menu.classList.contains('est-ouvert')) { // Si Échap et menu ouvert
      basculer(false); // Ferme le menu
      bouton.focus(); // Rend le focus au bouton
    } // Fin du if
  }); 
} 

/* 2. ANNÉE AUTOMATIQUE */
function initialiserAnnee() { // Fonction qui met à jour l'année
  const zone = document.getElementById('annee'); // Récupère l'élément de l'année
  if (zone) zone.textContent = new Date().getFullYear(); // Écrit l'année en cours
}

/* 3. FILTRES DE LA PAGE PROJETS */
function initialiserFiltres() { // Fonction qui gère le filtrage
  const barre = document.getElementById('filtres'); // Récupère la barre de filtres
  if (!barre) return; // Sort si on n'est pas sur la page projets
  const boutons = barre.querySelectorAll('.filtre'); // Liste des boutons de filtre
  const etudes = document.querySelectorAll('.etude'); // Liste des études de cas
  const statut = document.getElementById('filtres-statut'); // Zone d'annonce (lecteurs d'écran)

  barre.addEventListener('click', function (evenement) { // Au clic dans la barre
    const bouton = evenement.target.closest('.filtre'); // Trouve le bouton cliqué
    if (!bouton) return; // Ignore les clics hors bouton
    const choix = bouton.dataset.filtre; // Lit la valeur du filtre choisi

    boutons.forEach(function (b) { // Pour chaque bouton
      b.setAttribute('aria-pressed', String(b === bouton)); // Marque seulement le bouton actif
    });

    let visibles = 0; // Compteur d'études affichées
    etudes.forEach(function (etude) { // Pour chaque étude
      const categories = etude.dataset.categories.split(' '); // Récupère ses catégories
      const afficher = choix === 'tous' || categories.includes(choix); // Vrai si elle correspond
      etude.hidden = !afficher; // Cache ou affiche l'étude
      if (afficher) visibles += 1; // Compte les études visibles
    });

    if (statut) statut.textContent = visibles + ' étude(s) de cas affichée(s).'; // Annonce le résultat
  });
} 

/* 4. VALIDATION DU FORMULAIRE */
const MOTIF_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // Expression régulière d'un email simple valide
const LONGUEUR_MIN_MESSAGE = 20; // Nombre minimal de caractères du message

function afficherErreur(champ, message) { // Affiche une erreur sous un champ
  const zone = document.getElementById('erreur-' + champ.id); // Trouve la zone d'erreur associée
  champ.setAttribute('aria-invalid', 'true'); // Signale le champ invalide aux technologies d'assistance
  champ.closest('.champ').classList.add('champ--invalide'); // Ajoute le style d'erreur
  if (zone) zone.textContent = message; // Écrit le message d'erreur
} 

function effacerErreur(champ) { // Retire l'erreur d'un champ
  const zone = document.getElementById('erreur-' + champ.id); // Trouve la zone d'erreur associée
  champ.removeAttribute('aria-invalid'); // Retire l'état invalide
  champ.closest('.champ').classList.remove('champ--invalide'); // Retire le style d'erreur
  if (zone) zone.textContent = ''; // Vide le message
} 

function verifierChamp(champ) { // Vérifie un champ et renvoie true s'il est valide
  const valeur = champ.value.trim(); // Valeur saisie sans espaces inutiles
  effacerErreur(champ); // Réinitialise l'état précédent

  if (champ.id === 'nom' && valeur === '') { // Nom vide
    afficherErreur(champ, 'Veuillez saisir votre nom.'); // Message clair
    return false; // Champ invalide
  }

  if (champ.id === 'email') { // Champ email
    if (valeur === '') { // Email vide
      afficherErreur(champ, 'Veuillez saisir votre adresse email.'); // Message clair
      return false; // Champ invalide
    } // Fin du if vide
    if (!MOTIF_EMAIL.test(valeur)) { // Format incorrect
      afficherErreur(champ, 'Adresse email invalide. Exemple : prenom@domaine.com'); // Message avec exemple
      return false; // Champ invalide
    } 
  } 

  if (champ.id === 'sujet' && valeur === '') { // Sujet vide
    afficherErreur(champ, 'Veuillez indiquer le sujet de votre demande.'); // Message clair
    return false; // Champ invalide
  } 

  if (champ.id === 'message') { // Champ message
    if (valeur === '') { // Message vide
      afficherErreur(champ, 'Veuillez écrire votre message.'); // Message clair
      return false; // Champ invalide
    }
    if (valeur.length < LONGUEUR_MIN_MESSAGE) { // Message trop court
      afficherErreur(champ, 'Votre message est trop court (' + valeur.length + '/' + LONGUEUR_MIN_MESSAGE + ' caractères minimum).'); // Message avec compteur
      return false; // Champ invalide
    } 
  } 

  return true; // Aucun problème détecté
} 

function initialiserFormulaire() { // Fonction qui branche la validation
  const formulaire = document.getElementById('form-contact'); // Récupère le formulaire
  if (!formulaire) return; // Sort si absent (page projets)
  const retour = document.getElementById('retour-formulaire'); // Zone du message global
  const champs = formulaire.querySelectorAll('[required]'); // Tous les champs obligatoires

  champs.forEach(function (champ) { // Pour chaque champ obligatoire
    champ.addEventListener('blur', function () { verifierChamp(champ); }); // Vérifie à la sortie du champ
    champ.addEventListener('input', function () { // À chaque saisie
      if (champ.getAttribute('aria-invalid') === 'true') verifierChamp(champ); // Re-vérifie si déjà en erreur
    });
  });

  formulaire.addEventListener('submit', function (evenement) { // À la soumission
    evenement.preventDefault(); // Empêche l'envoi réel (démonstration front)
    retour.className = 'formulaire__retour'; // Réinitialise le style du retour
    let premierInvalide = null; // Mémorise le premier champ en erreur

    champs.forEach(function (champ) { // Pour chaque champ obligatoire
      const valide = verifierChamp(champ); // Vérifie le champ
      if (!valide && !premierInvalide) premierInvalide = champ; // Retient le premier invalide
    });

    if (premierInvalide) { // S'il y a au moins une erreur
      retour.textContent = 'Le formulaire contient des erreurs. Corrigez les champs signalés puis réessayez.'; // Message d'erreur global
      retour.classList.add('formulaire__retour--erreur'); // Style d'erreur
      premierInvalide.focus(); // Place le focus sur le premier champ à corriger
      return; // Arrête ici
    } 

    retour.textContent = 'Merci ! Votre message a bien été validé. Je vous répondrai rapidement.'; // Message de succès
    retour.classList.add('formulaire__retour--succes'); // Style de succès
    formulaire.reset(); // Vide le formulaire
  });
} 

/* 5. LANCEMENT */
initialiserMenu(); // Active le menu mobile
initialiserAnnee(); // Met à jour l'année
initialiserFiltres(); // Active les filtres (page projets)
initialiserFormulaire(); // Active la validation (page d'accueil)
