'use strict';

/* ============================================================
   TRADUCTIONS FR / EN
   Pour modifier un texte : cherchez sa clé (ex. "hero.text")
   et changez-la dans les DEUX langues.
   ============================================================ */
const TEXTES = {
  fr: {
    'meta.titre.accueil': 'Nick TCHUENKAM | Data, projets et transformation digitale',
    'meta.desc.accueil': 'Portfolio de Nick TCHUENKAM : analyse de données, gestion de projets et transformation digitale.',
    'meta.titre.projets': 'Études de cas | Nick TCHUENKAM',
    'meta.desc.projets': 'Études de cas de Nick TCHUENKAM : RRAM / SSATP, LeevLong, Bank Loan Analysis et U-Nick Agro.',

    'skip': 'Aller au contenu principal',
    'nav.label': 'Navigation principale',
    'nav.apropos': 'À propos', 'nav.services': 'Services', 'nav.projets': 'Projets',
    'nav.methode': 'Ma méthode', 'nav.faq': 'FAQ', 'nav.contact': 'Contact',
    'nav.cta': 'Travaillons ensemble !',
    'nav.ouvrir': 'Ouvrir le menu', 'nav.fermer': 'Fermer le menu',
    'lang.label': 'Choisir la langue',

    'hero.titre': 'Des données aux décisions.<br>Des projets aux résultats.',
    'hero.texte': "J'aide les organisations à transformer leurs données en insights exploitables et à piloter des projets complexes avec rigueur et précision.",
    'hero.btn1': 'Voir mes projets', 'hero.btn2': 'Travaillons ensemble',
    'hero.alt': 'Nick TCHUENKAM devant six écrans affichant des tableaux de bord de données',

    'chiffres.titre': 'Quelques repères de mon parcours',
    'chiffres.1.v': '10+', 'chiffres.1.t': 'tableaux de bord Power BI conçus pour le pilotage décisionnel',
    'chiffres.2.v': '5+', 'chiffres.2.t': 'projets pilotés end to end',
    'chiffres.3.v': '20+', 'chiffres.3.t': "plans d'analyses statistiques élaborés",
    'chiffres.4.v': '1er', 'chiffres.4.t': 'prix national à l’Orange Summer Challenge 2024',

    'services.titre': 'Ce que je peux faire pour votre organisation',
    'services.1.t': 'Data & Business Intelligence',
    'services.1.d': 'Conception de dashboards interactifs, visualisation de données complexes et reporting automatisé pour faciliter la prise de décision stratégique.',
    'services.2.t': 'Gestion de projets & performance',
    'services.2.d': 'Planification rigoureuse, définition et suivi de KPIs, et mise en place de systèmes de Monitoring & Evaluation pour garantir le succès des initiatives.',
    'services.3.t': 'Transformation digitale',
    'services.3.d': 'Analyse des processus métiers, optimisation des workflows et accompagnement au changement pour des transitions numériques fluides.',

    'outils.titre': 'Mes outils au quotidien',
    'outils.excel': 'Excel avancé',

    'projets.titre': 'Des projets qui démontrent mes compétences',
    'projets.btn': 'Voir toutes les études de cas',
    'tag.encours': 'En cours', 'tag.valide': 'Validé', 'tag.ia': 'IA',
    'tag.risque': 'Analyse de risque', 'tag.faisabilite': 'Étude de faisabilité', 'tag.business': 'Analyse métier',
    'role.rram': 'Rôle : Data Specialist', 'role.leevlong': 'Rôle : Data Scientist',
    'role.bank': 'Rôle : BI Developer', 'role.agro': 'Rôle : Project Analyst',
    'carte.rram': 'Projet panafricain de renforcement de la gestion et de la résilience des infrastructures routières.',
    'carte.leevlong': 'Solution HealthTech dédiée au suivi des maladies cardiovasculaires par la donnée et l’IA.',
    'carte.bank': 'Analyse des données de crédit pour améliorer l’évaluation du risque et la décision d’octroi de prêts.',
    'carte.agro': 'Étude de faisabilité et business plan d’une serre intelligente à Douala.',
    'alt.rram': 'Bannière du projet SSATP Pillar 4 : Resilient Road Asset Management',
    'alt.leevlong': 'Logo LeevLong : croix médicale, stéthoscope et battement de cœur',
    'alt.bank': 'En-tête du tableau de bord Analyse des prêts bancaires avec ses indicateurs clés',
    'alt.agro': 'Logo U-Nick Agro : la technologie au service de votre assiette',

    'methode.titre': 'Ma façon de transformer un problème en solution',
    'methode.1.t': 'Comprendre', 'methode.1.d': 'Analyse des besoins et du contexte.',
    'methode.2.t': 'Analyser', 'methode.2.d': 'Exploration des données et identification des leviers.',
    'methode.3.t': 'Concevoir', 'methode.3.d': 'Architecture de la solution et plan d’action.',
    'methode.4.t': 'Mettre en œuvre', 'methode.4.d': 'Développement et déploiement rigoureux.',
    'methode.5.t': 'Mesurer', 'methode.5.d': 'Suivi des KPI et ajustements continus.',


    'apropos.titre': 'Un pont entre la technique et la stratégie',
    'apropos.p1': 'Je suis Nick TCHUENKAM, un professionnel bilingue et multidisciplinaire, spécialisé dans la traduction d’objectifs commerciaux complexes en architectures de données robustes, avec des analyses de gestion de projet claires.',
    'apropos.p2': 'Mon approche relie données, performance, gestion de projet et transformation digitale afin de rendre l’information exploitable et les décisions plus structurées.',
    'apropos.formation': 'Master en Gestion, Analyse et Évaluation des Projets, ESSEC, Université de Douala',
    'apropos.cv': 'Télécharger mon CV (PDF)',
    'apropos.alt': 'Portrait de Nick TCHUENKAM en costume',

    'faq.titre': 'Questions fréquentes',
    'faq.1.q': 'Quels types de projets gérez-vous principalement ?',
    'faq.1.r': 'Des projets de data analytics, de business intelligence, de suivi-évaluation et de transformation digitale, dans des secteurs variés (infrastructures, santé, finance, agriculture, etc.).',
    'faq.2.q': 'Travaillez-vous avec des équipes existantes ?',
    'faq.2.r': 'Oui. Je m’intègre facilement à vos équipes multidisciplinaires. Nous travaillons en synergie, en alignant les indicateurs sur les objectifs stratégiques.',
    'faq.3.q': 'Quel est le délai typique pour démarrer une mission ?',
    'faq.3.r': 'Il n’y a pas de délai fixe : la durée dépend du projet. Nous la définissons ensemble, avec vous, après un échange de cadrage.',

    'contact.titre': 'Vous avez un projet ?',
    'contact.intro': 'Décrivez votre besoin en quelques lignes. Je vous réponds rapidement.',
    'form.nom': 'Nom *', 'form.email': 'Email *', 'form.org': 'Organisation',
    'form.sujet': 'Sujet *', 'form.message': 'Message * (20 caractères minimum)',
    'form.envoyer': 'Démarrer une conversation',
    'err.nom': 'Veuillez saisir votre nom.',
    'err.email.vide': 'Veuillez saisir votre adresse email.',
    'err.email.format': 'Adresse email invalide. Exemple : prenom@domaine.com',
    'err.sujet': 'Veuillez indiquer le sujet de votre demande.',
    'err.message.vide': 'Veuillez écrire votre message.',
    'err.message.court': 'Votre message est trop court ({n}/{min} caractères minimum).',
    'err.global': 'Le formulaire contient des erreurs. Corrigez les champs signalés puis réessayez.',
    'form.succes': 'Merci ! Votre messagerie s’ouvre avec votre message prêt à envoyer.',

    'footer.droits': 'Tous droits réservés.',
    'footer.nav': 'Navigation du pied de page',
    'footer.linkedin': 'Profil LinkedIn', 'footer.github': 'Profil GitHub',
    'footer.email': 'Envoyer un email', 'footer.cv': 'Télécharger mon CV',

    /* Page projets */
    'p.titre': 'Études de cas',
    'p.intro': 'Découvrez comment j’aborde des problématiques de data, de projets et de transformation digitale pour construire des solutions concrètes et exploitables.',
    'p.liste': 'Liste des études de cas',
    'f.label': 'Filtrer les études de cas par domaine',
    'f.tous': 'Tous', 'f.ia': 'IA / ML',
    'f.statut': '{n} étude(s) de cas affichée(s).',
    's.contexte': 'Contexte', 's.contribution': 'Ma contribution', 's.livrables': 'Livrables',
    'rram.ctx': 'Gestion résiliente des actifs routiers en Afrique, dans le cadre du pilier 4 du SSATP.',
    'rram.contrib': 'Analyse des données, conception des tableaux de bord, production des rapports et des présentations.',
    'rram.l1': 'Questionnaire', 'rram.l2': 'Tableau de bord', 'rram.l3': 'KPIs',
    'leev.ctx': 'Système intelligent de gestion des paramètres vitaux pour le suivi des maladies cardiovasculaires.',
    'leev.contrib': 'Co-fondateur et Data Scientist : développement des modèles de prédiction des crises de santé et conception d’un assistant médical virtuel.',
    'leev.l1': 'Jeu de données', 'leev.l2': 'Pipeline ML', 'leev.l3': 'Résultats de prédiction',
    'bank.ctx': 'Évaluation du risque de crédit à partir des données de prêts bancaires.',
    'bank.contrib': 'Traitement des données, identification des facteurs de risque de non-remboursement et conception d’un modèle prédictif de défaut de prêt.',
    'bank.l1': 'Analyse exploratoire', 'bank.l2': 'Variables de risque', 'bank.l3': 'Indicateurs du modèle',
    'agro.ctx': 'Serre intelligente pour la production de légumes frais à Douala.',
    'agro.contrib': 'Analyse de marché, étude technique et modélisation financière du projet.',
    'agro.l1': 'Analyse de marché', 'agro.l2': 'Schéma technique', 'agro.l3': 'Modèle financier',
    'ap.titre': 'Des projets différents, une même approche',
    'ap.1.t': 'Data', 'ap.1.d': 'Collecte et structuration des informations brutes.',
    'ap.2.t': 'Analyse', 'ap.2.d': 'Modélisation et extraction de valeur.',
    'ap.3.t': 'Projets', 'ap.3.d': 'Pilotage rigoureux vers les objectifs.',
    'ap.4.t': 'Solutions', 'ap.4.d': 'Déploiement d’outils concrets et mesurables.',
    'cta.titre': 'Vous avez une problématique similaire ?',
    'cta.btn2': 'Me contacter'
  },

  en: {
    'meta.titre.accueil': 'Nick TCHUENKAM | Data, projects and digital transformation',
    'meta.desc.accueil': 'Portfolio of Nick TCHUENKAM: data analysis, project management and digital transformation.',
    'meta.titre.projets': 'Case studies | Nick TCHUENKAM',
    'meta.desc.projets': 'Case studies by Nick TCHUENKAM: RRAM / SSATP, LeevLong, Bank Loan Analysis and U-Nick Agro.',

    'skip': 'Skip to main content',
    'nav.label': 'Main navigation',
    'nav.apropos': 'About', 'nav.services': 'Services', 'nav.projets': 'Projects',
    'nav.methode': 'My method', 'nav.faq': 'FAQ', 'nav.contact': 'Contact',
    'nav.cta': 'Let’s work together!',
    'nav.ouvrir': 'Open menu', 'nav.fermer': 'Close menu',
    'lang.label': 'Choose language',

    'hero.titre': 'From data to decisions.<br>From projects to results.',
    'hero.texte': 'I help organizations turn their data into actionable insights and run complex projects with rigor and precision.',
    'hero.btn1': 'See my projects', 'hero.btn2': 'Let’s work together',
    'hero.alt': 'Nick TCHUENKAM in front of six screens showing data dashboards',

    'chiffres.titre': 'A few markers from my career',
    'chiffres.1.v': '10+', 'chiffres.1.t': 'Power BI dashboards built for decision-making',
    'chiffres.2.v': '5+', 'chiffres.2.t': 'project monitoring end to end',
    'chiffres.3.v': '20+', 'chiffres.3.t': 'statistical analysis plans produced',
    'chiffres.4.v': '1st', 'chiffres.4.t': 'national prize at the Orange Summer Challenge 2024',

    'services.titre': 'What I can do for your organization',
    'services.1.t': 'Data & Business Intelligence',
    'services.1.d': 'Interactive dashboards, complex data visualization and automated reporting to support strategic decision-making.',
    'services.2.t': 'Project management & performance',
    'services.2.d': 'Rigorous planning, KPI definition and tracking, and Monitoring & Evaluation systems to secure the success of your initiatives.',
    'services.3.t': 'Digital transformation',
    'services.3.d': 'Business process analysis, workflow optimization and change support for smooth digital transitions.',

    'outils.titre': 'My everyday tools',
    'outils.excel': 'Advanced Excel',

    'projets.titre': 'Projects that showcase my skills',
    'projets.btn': 'See all case studies',
    'tag.encours': 'Ongoing', 'tag.valide': 'Validated', 'tag.ia': 'AI',
    'tag.risque': 'Risk analysis', 'tag.faisabilite': 'Feasibility study', 'tag.business': 'Business analysis',
    'role.rram': 'Role: Data Specialist', 'role.leevlong': 'Role: Data Scientist',
    'role.bank': 'Role: BI Developer', 'role.agro': 'Role: Project Analyst',
    'carte.rram': 'Pan-African project strengthening the management and resilience of road infrastructure.',
    'carte.leevlong': 'HealthTech solution for monitoring cardiovascular diseases through data and AI.',
    'carte.bank': 'Credit data analysis to improve risk assessment and loan approval decisions.',
    'carte.agro': 'Feasibility study and business plan for a smart greenhouse in Douala.',
    'alt.rram': 'Banner of the SSATP Pillar 4 project: Resilient Road Asset Management',
    'alt.leevlong': 'LeevLong logo: medical cross, stethoscope and heartbeat line',
    'alt.bank': 'Header of the bank loan analysis dashboard with its key indicators',
    'alt.agro': 'U-Nick Agro logo: technology serving your plate',

    'methode.titre': 'How I turn a problem into a solution',
    'methode.1.t': 'Understand', 'methode.1.d': 'Needs and context analysis.',
    'methode.2.t': 'Analyze', 'methode.2.d': 'Data exploration and identification of levers.',
    'methode.3.t': 'Design', 'methode.3.d': 'Solution architecture and action plan.',
    'methode.4.t': 'Implement', 'methode.4.d': 'Rigorous development and deployment.',
    'methode.5.t': 'Measure', 'methode.5.d': 'KPI tracking and continuous adjustments.',


    'apropos.titre': 'A bridge between technology and strategy',
    'apropos.p1': 'I am Nick TCHUENKAM, a bilingual, multidisciplinary professional who turns complex business goals into robust data architectures, backed by clear project management analysis.',
    'apropos.p2': 'My approach connects data, performance, project management and digital transformation to make information actionable and decisions better structured.',
    'apropos.formation': 'Master’s in Project Management, Analysis and Evaluation, ESSEC, University of Douala',
    'apropos.cv': 'Download my CV (PDF)',
    'apropos.alt': 'Portrait of Nick TCHUENKAM in a suit',

    'faq.titre': 'Frequently asked questions',
    'faq.1.q': 'What types of projects do you mainly handle?',
    'faq.1.r': 'Data analytics, business intelligence, monitoring & evaluation and digital transformation projects across many sectors (infrastructure, health, finance, agriculture, etc.).',
    'faq.2.q': 'Do you work with existing teams?',
    'faq.2.r': 'Yes. I fit easily into multidisciplinary teams. We work in synergy, aligning indicators with strategic goals.',
    'faq.3.q': 'How long does it take to start an assignment?',
    'faq.3.r': 'There is no fixed lead time: it depends on the project. We define it together after an initial scoping discussion.',

    'contact.titre': 'Have a project in mind?',
    'contact.intro': 'Describe your need in a few lines. I will get back to you quickly.',
    'form.nom': 'Name *', 'form.email': 'Email *', 'form.org': 'Organization',
    'form.sujet': 'Subject *', 'form.message': 'Message * (20 characters minimum)',
    'form.envoyer': 'Start a conversation',
    'err.nom': 'Please enter your name.',
    'err.email.vide': 'Please enter your email address.',
    'err.email.format': 'Invalid email address. Example: name@domain.com',
    'err.sujet': 'Please enter the subject of your request.',
    'err.message.vide': 'Please write your message.',
    'err.message.court': 'Your message is too short ({n}/{min} characters minimum).',
    'err.global': 'The form contains errors. Fix the highlighted fields and try again.',
    'form.succes': 'Thank you! Your email app is opening with your message ready to send.',

    'footer.droits': 'All rights reserved.',
    'footer.nav': 'Footer navigation',
    'footer.linkedin': 'LinkedIn profile', 'footer.github': 'GitHub profile',
    'footer.email': 'Send an email', 'footer.cv': 'Download my CV',

    'p.titre': 'Case studies',
    'p.intro': 'See how I approach data, project and digital transformation challenges to build concrete, usable solutions.',
    'p.liste': 'List of case studies',
    'f.label': 'Filter case studies by field',
    'f.tous': 'All', 'f.ia': 'AI / ML',
    'f.statut': '{n} case study(ies) displayed.',
    's.contexte': 'Context', 's.contribution': 'My contribution', 's.livrables': 'Deliverables',
    'rram.ctx': 'Resilient road asset management in Africa, under SSATP’s fourth pillar.',
    'rram.contrib': 'Data analysis, dashboard design, production of reports and presentations.',
    'rram.l1': 'Questionnaire', 'rram.l2': 'Dashboard', 'rram.l3': 'KPIs',
    'leev.ctx': 'Intelligent vital-signs management system for monitoring cardiovascular diseases.',
    'leev.contrib': 'Co-founder and Data Scientist: built health-crisis prediction models and designed a virtual medical assistant.',
    'leev.l1': 'Dataset', 'leev.l2': 'ML pipeline', 'leev.l3': 'Prediction results',
    'bank.ctx': 'Credit risk assessment based on bank loan data.',
    'bank.contrib': 'Data processing, identification of loan default risk factors and design of a predictive loan default model.',
    'bank.l1': 'Exploratory analysis', 'bank.l2': 'Risk variables', 'bank.l3': 'Model indicators',
    'agro.ctx': 'Smart greenhouse for fresh vegetable production in Douala.',
    'agro.contrib': 'Market analysis, technical study and financial modeling of the project.',
    'agro.l1': 'Market analysis', 'agro.l2': 'Technical diagram', 'agro.l3': 'Financial model',
    'ap.titre': 'Different projects, one approach',
    'ap.1.t': 'Data', 'ap.1.d': 'Collecting and structuring raw information.',
    'ap.2.t': 'Analysis', 'ap.2.d': 'Modeling and extracting value.',
    'ap.3.t': 'Projects', 'ap.3.d': 'Rigorous steering towards objectives.',
    'ap.4.t': 'Solutions', 'ap.4.d': 'Deploying concrete, measurable tools.',
    'cta.titre': 'Facing a similar challenge?',
    'cta.btn2': 'Contact me'
  }
};

const CLE_STOCKAGE = 'langue-portfolio'; // Clé de mémorisation du choix de langue
let langueCourante = 'fr';

/* Renvoie le texte traduit ; {n}, {min}… sont remplacés par les valeurs fournies */
function t(cle, valeurs) {
  let texte = (TEXTES[langueCourante] && TEXTES[langueCourante][cle]) || TEXTES.fr[cle] || cle;
  if (valeurs) {
    Object.keys(valeurs).forEach(function (k) { texte = texte.replace('{' + k + '}', valeurs[k]); });
  }
  return texte;
}

/* Applique la langue à toute la page */
function appliquerLangue(langue) {
  langueCourante = TEXTES[langue] ? langue : 'fr';
  document.documentElement.lang = langueCourante;

  document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-attr]').forEach(function (el) { // ex. "alt:hero.alt;title:xxx"
    el.dataset.i18nAttr.split(';').forEach(function (paire) {
      const morceaux = paire.split(':');
      el.setAttribute(morceaux[0].trim(), t(morceaux[1].trim()));
    });
  });
  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.lang === langueCourante));
  });

  try { localStorage.setItem(CLE_STOCKAGE, langueCourante); } catch (e) { /* stockage indisponible */ }
  document.dispatchEvent(new CustomEvent('langchange')); // Prévient main.js
}

function initialiserLangue() {
  let choix = null;
  try { choix = localStorage.getItem(CLE_STOCKAGE); } catch (e) { /* ignoré */ }
  if (!choix) choix = (navigator.language || 'fr').toLowerCase().indexOf('en') === 0 ? 'en' : 'fr';

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { appliquerLangue(b.dataset.lang); });
  });
  appliquerLangue(choix);
}

initialiserLangue();
