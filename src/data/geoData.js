// ============================================================================
// Fallcon Tech — Pages géo-compétences (programmatic SEO)
// 16 pays d'Afrique de l'Ouest et centrale francophone × 20 compétences
// ============================================================================

export const GEO_SITE_URL = "https://fallcontech.com";

// ---------------------------------------------------------------------------
// Pays
// ---------------------------------------------------------------------------
export const GEO_COUNTRIES = [
  {
    slug: "senegal",
    name: "Sénégal",
    prep: "au",
    gen: "du",
    capital: "Dakar",
    cities: "Dakar, Thiès, Saint-Louis, Touba, Kaolack",
    currency: "Franc CFA (UEMOA)",
    zone: "UEMOA · CEDEAO",
    mobileMoney: "Orange Money, Wave, Free Money",
    flag: "🇸🇳",
    phone: "+221",
    note:
      "Le Sénégal est l'un des marchés numériques les plus dynamiques d'Afrique de l'Ouest, avec des administrations et des entreprises de plus en plus engagées dans la digitalisation de leurs procédures.",
  },
  {
    slug: "cote-divoire",
    name: "Côte d'Ivoire",
    prep: "en",
    gen: "de",
    capital: "Abidjan",
    cities: "Abidjan, Bouaké, Yamoussoukro, San-Pédro",
    currency: "Franc CFA (UEMOA)",
    zone: "UEMOA · CEDEAO",
    mobileMoney: "Orange Money, Wave, MTN MoMo, Moov Money",
    flag: "🇨🇮",
    phone: "+225",
    note:
      "La Côte d'Ivoire est un pôle économique majeur de la sous-région : ses entreprises, institutions et collectivités investissent massivement dans les outils numériques de gestion.",
  },
  {
    slug: "mali",
    name: "Mali",
    prep: "au",
    gen: "du",
    capital: "Bamako",
    cities: "Bamako, Sikasso, Ségou, Mopti",
    currency: "Franc CFA (UEMOA)",
    zone: "UEMOA · CEDEAO",
    mobileMoney: "Orange Money, Wave, Moov Money",
    flag: "🇲🇱",
    phone: "+223",
    note:
      "Au Mali, les administrations centrales, les collectivités et les ONG cherchent des outils simples et robustes pour fiabiliser le courrier, les dossiers et le suivi des projets.",
  },
  {
    slug: "burkina-faso",
    name: "Burkina Faso",
    prep: "au",
    gen: "du",
    capital: "Ouagadougou",
    cities: "Ouagadougou, Bobo-Dioulasso, Koudougou",
    currency: "Franc CFA (UEMOA)",
    zone: "UEMOA · CEDEAO",
    mobileMoney: "Orange Money, Wave, Moov Money",
    flag: "🇧🇫",
    phone: "+226",
    note:
      "Au Burkina Faso, la dématérialisation administrative et le suivi des programmes (ONG, santé, éducation) créent une forte demande de solutions logicielles locales.",
  },
  {
    slug: "guinee",
    name: "Guinée",
    prep: "en",
    gen: "de",
    capital: "Conakry",
    cities: "Conakry, Kankan, Kindia, Labé",
    currency: "Franc guinéen (GNF)",
    zone: "CEDEAO",
    mobileMoney: "Orange Money, MTN MoMo, Moov Money",
    flag: "🇬🇳",
    phone: "+224",
    note:
      "En Guinée, le paiement mobile et les besoins de digitalisation des services (banques, commerces, administrations) progressent rapidement autour de Conakry et des grandes villes.",
  },
  {
    slug: "benin",
    name: "Bénin",
    prep: "au",
    gen: "du",
    capital: "Cotonou",
    cities: "Cotonou, Porto-Novo, Parakou",
    currency: "Franc CFA (UEMOA)",
    zone: "UEMOA · CEDEAO",
    mobileMoney: "MTN MoMo, Moov Money, Wave",
    flag: "🇧🇯",
    phone: "+229",
    note:
      "Le Bénin s'est engagé dans une transformation numérique volontariste (services publics en ligne, e-gouvernement) : les administrations et les PME de Cotonou et Parakou modernisent leurs outils de gestion.",
  },
  {
    slug: "togo",
    name: "Togo",
    prep: "au",
    gen: "du",
    capital: "Lomé",
    cities: "Lomé, Sokodé, Kara",
    currency: "Franc CFA (UEMOA)",
    zone: "UEMOA · CEDEAO",
    mobileMoney: "Togocel Flash, Moov Money, Wave",
    flag: "🇹🇬",
    phone: "+228",
    note:
      "Au Togo, la digitalisation des services administratifs et du commerce (Lomé, Kara, Sokodé) s'accélère, portée par un écosystème de paiement mobile très actif.",
  },
  {
    slug: "niger",
    name: "Niger",
    prep: "au",
    gen: "du",
    capital: "Niamey",
    cities: "Niamey, Zinder, Maradi",
    currency: "Franc CFA (UEMOA)",
    zone: "UEMOA · CEDEAO",
    mobileMoney: "Orange Money, Moov Money, Mobicash",
    flag: "🇳🇪",
    phone: "+227",
    note:
      "Au Niger, les organisations (administrations, ONG, coopératives) ont besoin de solutions légères et fiables pour gérer courrier, stocks, projets et paiements malgré des contraintes de connectivité.",
  },
  {
    slug: "mauritanie",
    name: "Mauritanie",
    prep: "en",
    gen: "de",
    capital: "Nouakchott",
    cities: "Nouakchott, Nouadhibou, Kaédi",
    currency: "Ouguiya (MRU)",
    zone: "Maghreb · Afrique de l'Ouest",
    mobileMoney: "Orange Money, Mastercard Mobile",
    flag: "🇲🇷",
    phone: "+222",
    note:
      "En Mauritanie, les entreprises et administrations de Nouakchott et Nouadhibou modernisent leur gestion (courrier, stocks, facturation) avec des outils adaptés au contexte local.",
  },
  {
    slug: "gambie",
    name: "Gambie",
    prep: "en",
    gen: "de",
    capital: "Banjul",
    cities: "Banjul, Serrekunda, Brikama",
    currency: "Dalasi (GMD)",
    zone: "CEDEAO",
    mobileMoney: "QMoney, Afrimoney",
    flag: "🇬🇲",
    phone: "+220",
    note:
      "En Gambie, le secteur du tourisme et les PME de la région de Banjul et Serrekunda renforcent leur présence numérique et leurs outils de gestion.",
  },
  {
    slug: "guinee-bissau",
    name: "Guinée-Bissau",
    prep: "en",
    gen: "de",
    capital: "Bissau",
    cities: "Bissau, Bafatá, Gabú",
    currency: "Franc CFA (UEMOA)",
    zone: "UEMOA · CEDEAO",
    mobileMoney: "Orange Money, MTN MoMo",
    flag: "🇬🇼",
    phone: "+245",
    note:
      "En Guinée-Bissau, les administrations et les ONG présentes sur le territoire cherchent des solutions simples pour digitaliser le courrier, les paiements et le suivi des projets.",
  },
  {
    slug: "cap-vert",
    name: "Cap-Vert",
    prep: "au",
    gen: "du",
    capital: "Praia",
    cities: "Praia, Mindelo, Assomada",
    currency: "Escudo cap-verdien (CVE)",
    zone: "CEDEAO",
    mobileMoney: "CVMóvel, T+ Móvel",
    flag: "🇨🇻",
    phone: "+238",
    note:
      "Au Cap-Vert, l'économie numérique (tourisme, services, administrations) se développe à Praia et Mindelo avec un fort taux d'équipement mobile.",
  },
  {
    slug: "cameroun",
    name: "Cameroun",
    prep: "au",
    gen: "du",
    capital: "Yaoundé",
    cities: "Douala, Yaoundé, Garoua, Bamenda",
    currency: "Franc CFA (CEMAC)",
    zone: "CEMAC · CEDEAO",
    mobileMoney: "MTN MoMo, Orange Money",
    flag: "🇨🇲",
    phone: "+237",
    note:
      "Le Cameroun est un marché régional clé : les entreprises de Douala et Yaoundé, les cliniques et les ONG digitalisent massivement leur gestion et leurs paiements.",
  },
  {
    slug: "gabon",
    name: "Gabon",
    prep: "au",
    gen: "du",
    capital: "Libreville",
    cities: "Libreville, Port-Gentil, Franceville",
    currency: "Franc CFA (CEMAC)",
    zone: "CEMAC",
    mobileMoney: "Airtel Money, Moov Money",
    flag: "🇬🇦",
    phone: "+241",
    note:
      "Au Gabon, les administrations et les entreprises de Libreville et Port-Gentil modernisent leurs outils de gestion et de dématérialisation des procédures.",
  },
  {
    slug: "tchad",
    name: "Tchad",
    prep: "au",
    gen: "du",
    capital: "N'Djaména",
    cities: "N'Djaména, Moundou, Sarh",
    currency: "Franc CFA (CEMAC)",
    zone: "CEMAC",
    mobileMoney: "Airtel Money, Tigo Money",
    flag: "🇹🇩",
    phone: "+235",
    note:
      "Au Tchad, les ONG, les administrations et les entreprises de N'Djaména ont besoin de solutions robustes pour le suivi des projets, le courrier et la gestion financière.",
  },
  {
    slug: "rdc",
    name: "République démocratique du Congo",
    nameShort: "RDC",
    prep: "en",
    gen: "de la",
    capital: "Kinshasa",
    cities: "Kinshasa, Lubumbashi, Goma, Bukavu",
    currency: "Franc congolais (CDF)",
    zone: "SADC · Afrique centrale",
    mobileMoney: "M-Pesa, Orange Money, Airtel Money",
    flag: "🇨🇩",
    phone: "+243",
    note:
      "En RDC, le paiement mobile est omniprésent et les organisations de Kinshasa, Lubumbashi et Goma digitalisent leurs processus de gestion à grande vitesse.",
  },
];

// ---------------------------------------------------------------------------
// Compétences
// ---------------------------------------------------------------------------
export const GEO_COMPETENCES = [
  {
    slug: "creation-site-web",
    name: "Création de site web professionnel",
    type: "Création de site web",
    desc: "site web professionnel : site vitrine, catalogue ou plateforme, design mobile, base SEO et boutons WhatsApp",
    lead:
      "Nous créons des sites web professionnels, rapides et adaptés aux connexions locales, pour les entreprises et organisations de {capital} et des principales villes du {country}.",
    quickAnswer:
      "Fallcon Tech crée des sites web professionnels en {country} : site vitrine, catalogue ou plateforme, livré avec design mobile, base SEO, formulaire de contact et boutons WhatsApp. Intervention à distance et sur site depuis {capital}.",
    features: [
      "Site vitrine, site business, catalogue ou plateforme",
      "Design responsive adapté aux smartphones et connexions locales",
      "Base SEO : balises, sitemap, vitesse et indexation Google",
      "Formulaire de contact, WhatsApp et suivi des demandes",
      "Formation courte pour modifier vos contenus essentiels",
    ],
    faq: [
      {
        q: "Quel est le prix d'un site web en {country} ?",
        a: "Le budget dépend du nombre de pages, du design, du contenu et des fonctionnalités. Nous établissons un devis clair et détaillé après un premier échange sur vos objectifs.",
      },
      {
        q: "Combien de temps prend la création d'un site web ?",
        a: "Un site vitrine peut être livré en 1 à 3 semaines si les textes, images et validations sont disponibles rapidement.",
      },
      {
        q: "Pouvez-vous intervenir à distance depuis {capital} ?",
        a: "Oui. Nous travaillons à distance et pouvons organiser des sessions sur site si nécessaire. Les échanges se font par visioconférence, email et WhatsApp.",
      },
    ],
    relatedArticle: { to: "/article/creer-site-web-professionnel-dakar", label: "Guide : créer un site web professionnel" },
    relatedServices: [
      { to: "/services/creation-site-web-dakar", label: "Création de site web à Dakar" },
      { to: "/services/tarif-site-vitrine-senegal", label: "Tarif site vitrine" },
    ],
  },
  {
    slug: "developpement-web",
    name: "Développement web sur mesure",
    type: "Développement web",
    desc: "développement web sur mesure : applications web, portails, tableaux de bord et intégrations pour votre organisation",
    lead:
      "Nous développons des applications web sur mesure pour les organisations de {capital} et dans tout le pays : portails, tableaux de bord, outils métier et intégrations.",
    quickAnswer:
      "Fallcon Tech développe des applications web sur mesure en {country} : portails, tableaux de bord, workflows métier et intégrations (paiement mobile, API). Stack moderne React et Node.js, livraison testée et documentée.",
    features: [
      "Applications web métier : portails, dashboards, workflows",
      "Stack moderne React, Node.js, Firebase et bases de données",
      "Intégrations API, paiement mobile et messagerie",
      "SEO technique, performance et sécurité dès la conception",
      "Maintenance et évolutions après le lancement",
    ],
    faq: [
      {
        q: "Quel type d'application web développez-vous ?",
        a: "Des portails internes, des tableaux de bord de pilotage, des outils de gestion (courrier, projets, stocks), des plateformes publiques et des intégrations métier.",
      },
      {
        q: "Pouvez-vous intégrer le paiement mobile ?",
        a: "Oui, nous intégrons les opérateurs de paiement mobile présents en {country} ({mobileMoney}) avec des confirmations côté serveur et un rapprochement fiable.",
      },
      {
        q: "Comment se passe un projet à distance ?",
        a: "Cadrage par visioconférence, démonstrations régulières, livraison sur un environnement de test puis mise en production accompagnée et formation de vos équipes.",
      },
    ],
    relatedArticle: { to: "/article/developpement-web-professionnel-senegal", label: "Guide : développement web professionnel" },
    relatedServices: [
      { to: "/services/developpeur-web-senegal", label: "Développeur web" },
      { to: "/solutions/applications-metier", label: "Applications métier" },
    ],
  },
  {
    slug: "application-mobile",
    name: "Développement d'application mobile",
    type: "Application mobile",
    desc: "application mobile Android et iOS : MVP rapide, paiement mobile intégré et suivi de performance",
    lead:
      "Nous concevons des applications mobiles Android et iOS pour les entreprises et startups de {capital} et du {country}, de l'idée au lancement.",
    quickAnswer:
      "Fallcon Tech développe des applications mobiles en {country} : MVP en quelques semaines, applications Android et iOS, intégration du paiement mobile ({mobileMoney}) et tableaux de bord de suivi.",
    features: [
      "Applications Android et iOS (React Native)",
      "Passage rapide de l'idée au MVP testé",
      "Intégration du paiement mobile local",
      "Notifications, messagerie et synchronisation",
      "Suivi d'utilisation et mises à jour régulières",
    ],
    faq: [
      {
        q: "Combien coûte une application mobile ?",
        a: "Le coût dépend du périmètre et des fonctionnalités. Un MVP ciblé peut être livré rapidement ; nous chiffrons précisément après le cadrage des priorités.",
      },
      {
        q: "Pouvez-vous intégrer le paiement mobile ?",
        a: "Oui, nous intégrons les solutions de paiement mobile disponibles en {country} ({mobileMoney}) avec un parcours d'achat simple et sécurisé.",
      },
      {
        q: "L'application fonctionnera-t-elle avec une connexion lente ?",
        a: "Oui, nous concevons des applications légères, avec mise en cache hors-ligne, adaptées aux connexions mobiles de la région.",
      },
    ],
    relatedArticle: { to: "/article/developpement-application-mobile-dakar", label: "Guide : développer une application mobile" },
    relatedServices: [
      { to: "/services/mobile-app-development-senegal", label: "Mobile app development" },
      { to: "/solutions/applications-metier", label: "Applications métier" },
    ],
  },
  {
    slug: "logiciel-sur-mesure",
    name: "Logiciel métier sur mesure",
    type: "Logiciel sur mesure",
    desc: "logiciel métier sur mesure : CRM, stock, facturation, RH et workflows adaptés à vos processus",
    lead:
      "Nous développons des logiciels métier sur mesure pour les organisations de {capital} et du {country} : outils adaptés à vos processus, pas l'inverse.",
    quickAnswer:
      "Fallcon Tech développe des logiciels métier sur mesure en {country} : CRM, gestion de stock, facturation, suivi de projets ou outils métier spécifiques, avec rôles, tableaux de bord et formation de vos équipes.",
    features: [
      "CRM, stock, facturation, RH ou outil métier spécifique",
      "Rôles et permissions adaptés à votre organisation",
      "Tableaux de bord et indicateurs de pilotage",
      "Formation et documentation de vos équipes",
      "Hébergement, sauvegarde et maintenance",
    ],
    faq: [
      {
        q: "Pourquoi un logiciel sur mesure plutôt qu'un outil du marché ?",
        a: "Un logiciel sur mesure épouse vos processus réels : pas de compromis sur les règles métier, les rôles ou les rapports. C'est pertinent dès que l'outil générique vous force à travailler à sa manière.",
      },
      {
        q: "Quel budget pour un logiciel métier ?",
        a: "Le budget dépend du périmètre et de la complexité. Nous proposons un découpage en étapes pour lancer une première version utile rapidement, puis enrichir.",
      },
      {
        q: "Nos données sont-elles sécurisées ?",
        a: "Oui : sauvegardes régulières vérifiées, accès par rôles, chiffrement et hébergement adapté à vos contraintes de souveraineté.",
      },
    ],
    relatedArticle: { to: "/article/application-gestion-sur-mesure-senegal", label: "Guide : application de gestion sur mesure" },
    relatedServices: [
      { to: "/solutions/applications-metier", label: "Applications métier" },
      { to: "/services/software-development-senegal", label: "Software development" },
    ],
  },
  {
    slug: "gec-courrier",
    name: "GEC (gestion électronique du courrier)",
    type: "GEC · Courrier",
    desc: "gestion électronique du courrier : registre numérique, circuit de validation, alertes de délais et archivage",
    lead:
      "Nous installons des solutions de gestion électronique du courrier (GEC) pour les administrations et entreprises de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech met en place la gestion électronique du courrier (GEC) en {country} : registre numérique des entrées et sorties, circuit de validation, alertes de délais, recherche et archivage avec traçabilité complète.",
    features: [
      "Registre numérique des courriers entrants et sortants",
      "Circuit de validation et parapheur électronique",
      "Alertes de délais et relances automatiques",
      "Recherche rapide et archivage sécurisé",
      "Statistiques de traitement par service",
    ],
    faq: [
      {
        q: "Qu'est-ce qu'une solution GEC ?",
        a: "C'est un logiciel qui remplace le registre papier : chaque courrier est enregistré, orienté vers les bons services, validé électroniquement et archivé avec une traçabilité complète.",
      },
      {
        q: "Convient-elle à une administration ou une PME ?",
        a: "Oui. La solution s'adapte à la taille de l'organisation : un service, une mairie, une direction ou une entreprise avec plusieurs services.",
      },
      {
        q: "Peut-on reprendre les archives papier existantes ?",
        a: "Oui, nous accompagnons la numérisation et le classement des documents existants selon un plan de classement défini avec vous.",
      },
    ],
    relatedArticle: { to: "/article/gestion-electronique-courrier-gec-senegal", label: "Guide : GEC complète" },
    relatedServices: [
      { to: "/solutions/gestion-courrier-ged", label: "Gestion du courrier & GED" },
      { to: "/solutions/digitalisation-administrations", label: "Digitalisation des administrations" },
    ],
  },
  {
    slug: "ged-archivage",
    name: "GED et archivage électronique",
    type: "GED · Archivage",
    desc: "GED et archivage électronique : classement, recherche, droits d'accès et conservation à valeur probante",
    lead:
      "Nous déployons des plateformes de gestion électronique des documents (GED) pour les organisations de {capital} et du {country} : classement, recherche et archivage.",
    quickAnswer:
      "Fallcon Tech déploie des solutions de GED et d'archivage électronique en {country} : centralisation des documents, classement, recherche, droits d'accès, traçabilité et conservation à long terme.",
    features: [
      "Centralisation de tous vos documents dans une plateforme",
      "Classement et métadonnées adaptés à votre activité",
      "Droits d'accès par service et par profil",
      "Recherche rapide et versions des documents",
      "Horodatage et traçabilité des accès",
    ],
    faq: [
      {
        q: "La GED remplace-t-elle le partage de fichiers classique ?",
        a: "Oui, elle le structure : un référentiel unique, des droits précis, un historique des versions et des accès tracés, au lieu de dossiers partagés sans contrôle.",
      },
      {
        q: "Quelle différence avec un simple disque réseau ?",
        a: "La GED ajoute le classement intelligent, la recherche, les workflows de validation et la traçabilité, essentiels pour les documents sensibles ou réglementés.",
      },
      {
        q: "Les documents ont-ils une valeur légale ?",
        a: "Avec l'horodatage, la traçabilité et une conservation maîtrisée, les documents numériques peuvent avoir une valeur probante selon le cadre réglementaire du {country}.",
      },
    ],
    relatedArticle: { to: "/article/archivage-electronique-valeur-probante-senegal", label: "Guide : archivage électronique" },
    relatedServices: [
      { to: "/solutions/gestion-courrier-ged", label: "Gestion du courrier & GED" },
      { to: "/solutions/infrastructure-cybersecurite", label: "Infrastructure & cybersécurité" },
    ],
  },
  {
    slug: "digitalisation-administrations",
    name: "Digitalisation des administrations",
    type: "Digitalisation administrative",
    desc: "digitalisation des administrations : registres numériques, workflows, formulaires et conduite du changement",
    lead:
      "Nous accompagnons les administrations, mairies et collectivités de {capital} et du {country} dans la digitalisation de leurs procédures.",
    quickAnswer:
      "Fallcon Tech digitalise les procédures administratives en {country} : registres numériques, courrier, parapheur, formulaires et circuits de validation, avec formation et conduite du changement.",
    features: [
      "Registres numériques (courrier, délibérations, actes)",
      "Workflows de validation et parapheur électronique",
      "Formulaires et portails usagers",
      "Indicateurs de délais et de traitement",
      "Formation des agents et conduite du changement",
    ],
    faq: [
      {
        q: "Par où commencer la digitalisation d'une administration ?",
        a: "Par un diagnostic : identifier les procédures les plus lourdes (courrier, dossiers, délibérations) et les digitaliser une par une, avec un périmètre maîtrisé.",
      },
      {
        q: "Vos solutions s'intègrent-elles aux outils existants ?",
        a: "Oui, nous concevons des solutions compatibles avec votre organisation actuelle : import des données existantes, formats standards et interopérabilité.",
      },
      {
        q: "Comment gérez-vous la résistance au changement ?",
        a: "Formation, accompagnement sur le terrain et écrans simples : la solution doit être plus rapide à utiliser que le papier, sinon elle ne sera pas adoptée.",
      },
    ],
    relatedArticle: { to: "/article/digitalisation-services-publics-senegal", label: "Guide : digitalisation des services publics" },
    relatedServices: [
      { to: "/solutions/digitalisation-administrations", label: "Digitalisation des administrations" },
      { to: "/solutions/gestion-courrier-ged", label: "Gestion du courrier & GED" },
    ],
  },
  {
    slug: "dematerialisation-marches-publics",
    name: "Dématérialisation des marchés publics",
    type: "Marchés publics",
    desc: "dématérialisation des marchés publics : publication des avis, soumission électronique et traçabilité complète",
    lead:
      "Nous dématérialisons les processus de marchés publics pour les acheteurs et soumissionnaires de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech dématérialise les marchés publics en {country} : publication des avis, dossiers en ligne, soumission électronique, évaluation tracée et archivage des procédures.",
    features: [
      "Publication et suivi des avis de marché",
      "Dépôt des dossiers par voie électronique",
      "Évaluation et procès-verbaux tracés",
      "Traçabilité complète des procédures",
      "Formation des équipes achat et des soumissionnaires",
    ],
    faq: [
      {
        q: "La soumission électronique est-elle acceptée dans le cadre réglementaire ?",
        a: "La dématérialisation se déploie progressivement selon les pays. Nous concevons les outils en cohérence avec la réglementation locale des marchés publics.",
      },
      {
        q: "Quels gains pour un acheteur public ?",
        a: "Moins de dossiers papier, des délais maîtrisés, une traçabilité complète et des évaluations plus transparentes.",
      },
      {
        q: "Pouvez-vous former nos fournisseurs ?",
        a: "Oui, nous formons les équipes internes et accompagnons les soumissionnaires pour déposer leurs dossiers en ligne sans difficulté.",
      },
    ],
    relatedArticle: { to: "/article/dematerialisation-marches-publics-senegal", label: "Guide : marchés publics dématérialisés" },
    relatedServices: [
      { to: "/solutions/digitalisation-administrations", label: "Digitalisation des administrations" },
      { to: "/solutions/gestion-courrier-ged", label: "Gestion du courrier & GED" },
    ],
  },
  {
    slug: "infrastructure-cybersecurite",
    name: "Infrastructure informatique et cybersécurité",
    type: "Infrastructure · Sécurité",
    desc: "infrastructure informatique et cybersécurité : audit, sauvegardes, supervision et continuité d'activité",
    // Snippet SERP propre à cette famille (boucle GSC hebdo).
    // Mesure 03/10→30/10/2026 (28 j vs 28 j précédents) : la famille entière fait
    // 0 clic pour ~1 000 impressions réparties sur 20 pages. Les requêtes qui
    // classent réellement sont « infrastructure it <pays> » (pos 2,4 à 8,4 :
    // Guinée 2,4 / Burkina 3,2 / Mauritanie 3,8 / Tchad 3,9 / RDC 8,4) et
    // « infrastructure informatique <pays> » (pos 3,0 à 17,2), pas
    // « sécurité informatique <pays> » (pos 29,9) ni « cybersécurité entreprise
    // <pays> » (pos 16,8 à 45,9). Le titre sécurité-seule ne contenait donc pas le
    // terme tapé. Titre aligné sur la requête, H1 inchangé.
    // {place} = « en Mauritanie » (page pays) ou « à Abidjan » (page ville).
    seoTitle: "Infrastructure informatique et cybersécurité {place}",
    // Boucle GSC 21/12/2026 : la description ne contenait pas le terme réellement tapé
    // (« infrastructure informatique <pays> », pos 5,2 Niger / 5,4 Gabon / position 3,2 Mauritanie)
    // alors que 11 pages pays cumulent ~1 000 impressions et 0 clic sur 28 j (21/11→18/12).
    // La description commence désormais par la requête, pour que Google la mette en gras.
    seoDescription:
      "Infrastructure informatique {place} : audit, serveurs, réseau, cybersécurité et sauvegardes. Devis sous 48 h, {intervention}.",
    lead:
      "Nous sécurisons l'infrastructure informatique des organisations de {capital} et du {country} : sauvegardes, supervision et continuité.",
    quickAnswer:
      "Fallcon Tech sécurise l'infrastructure informatique en {country} : audit, sauvegardes vérifiées, supervision, contrôle d'accès et continuité d'activité pour vos systèmes critiques. Nous intervenons {intervention}.",
    features: [
      "Audit et diagnostic de votre infrastructure",
      "Sauvegardes automatiques et tests de restauration",
      "Supervision et alertes en temps réel",
      "Contrôle des accès et protection des comptes",
      "Plan de continuité et reprise d'activité",
    ],
    faq: [
      {
        q: "Quels fournisseurs peuvent accompagner une entreprise {place} ?",
        a: "Un prestataire capable d'intervenir {place} et à distance : audit de l'existant, sauvegardes testées, supervision des serveurs et des postes, gestion des comptes et des accès, puis contrat de maintenance avec délai d'intervention écrit. Fallcon Tech couvre ces quatre volets depuis Dakar, pour les PME, les administrations et les structures de santé, avec un devis chiffré sous 48 h.",
      },
      {
        q: "Combien coûte un audit de sécurité informatique {place} ?",
        a: "Le prix dépend du nombre de serveurs, de postes et de sites à couvrir. L'audit est facturé à la journée d'intervention, et le devis détaille séparément l'audit, les sauvegardes et la supervision — vous validez chaque lot avant de vous engager.",
      },
      {
        q: "Quels sont les risques les plus fréquents ?",
        a: "Pertes de données sans sauvegarde, comptes compromis, logiciels non maintenus et coupures : nous traitons ces quatre risques en priorité.",
      },
      {
        q: "Faut-il un plan de cybersécurité complet ?",
        a: "Commencez par l'essentiel : sauvegardes vérifiées, mots de passe robustes, double authentification et mises à jour. Nous construisons ensuite le plan selon vos besoins.",
      },
      {
        q: "Intervenez-vous à distance ?",
        a: "Oui, la supervision et la maintenance se font à distance, avec des interventions sur site à {capital} si nécessaire.",
      },
    ],
    relatedArticle: { to: "/article/cybersecurite-pme-senegal", label: "Guide : cybersécurité PME" },
    relatedServices: [
      { to: "/solutions/infrastructure-cybersecurite", label: "Infrastructure & cybersécurité" },
      { to: "/article/sauvegarde-donnees-entreprises", label: "Guide : sauvegarde des données" },
    ],
  },
  {
    slug: "automatisation-whatsapp-business",
    name: "Automatisation WhatsApp Business",
    type: "Automatisation WhatsApp",
    desc: "automatisation WhatsApp Business : relances prospects, rappels de rendez-vous et workflows CRM",
    lead:
      "Nous automatisons WhatsApp Business pour les entreprises de {capital} et du {country} : relances, rappels et suivi client sans spam.",
    quickAnswer:
      "Fallcon Tech automatise WhatsApp Business en {country} : relances automatiques des prospects, rappels de rendez-vous, notifications de commandes et workflows CRM, conformes aux règles de messagerie.",
    features: [
      "Relances automatiques des prospects et clients",
      "Rappels de rendez-vous et de paiements",
      "Workflows CRM : qualification, devis, suivi",
      "Envois maîtrisés, sans spam ni blocage",
      "Tableau de bord des conversations et résultats",
    ],
    faq: [
      {
        q: "WhatsApp Business suffit-il pour automatiser ?",
        a: "Pour des volumes simples, oui. Dès que vous gérez plusieurs équipes ou des scénarios multiples, une solution dédiée avec API est plus fiable.",
      },
      {
        q: "Comment éviter d'être perçu comme du spam ?",
        a: "En segmentant, en espaçant les envois et en obtenant le consentement : nous configurons des scénarios utiles pour le client, pas des campagnes agressives.",
      },
      {
        q: "Pouvez-vous connecter WhatsApp à notre CRM ?",
        a: "Oui, nous connectons WhatsApp à vos outils existants pour centraliser prospects, relances et historiques dans un seul tableau de bord.",
      },
    ],
    relatedArticle: { to: "/article/automatisation-whatsapp-business-senegal", label: "Guide : automatisation WhatsApp" },
    relatedServices: [
      { to: "/services/automatisation-whatsapp-senegal", label: "Automatisation WhatsApp Sénégal" },
      { to: "/case-study/whatsapp", label: "Étude de cas WhatsApp" },
    ],
  },
  {
    slug: "paiement-mobile-money",
    name: "Intégration paiement mobile money",
    type: "Paiement mobile",
    desc: "intégration paiement mobile money : encaissements Wave, Orange Money, MTN MoMo et autres sur sites, apps et machines",
    lead:
      "Nous intégrons le paiement mobile money pour les entreprises de {capital} et du {country} : sites, applications et machines automatiques.",
    quickAnswer:
      "Fallcon Tech intègre le paiement mobile money en {country} ({mobileMoney}) : encaissements sur site web, application ou machine automatique, avec confirmations côté serveur et rapprochement des transactions.",
    features: [
      "Encaissements sur site web, app et borne",
      "Intégration des opérateurs locaux ({mobileMoney})",
      "Confirmations côté serveur, sans perte de transaction",
      "Rapprochement et exports comptables",
      "Supervision des transactions et alertes",
    ],
    faq: [
      {
        q: "Quels opérateurs de paiement mobile intégrez-vous ?",
        a: "Nous intégrons les opérateurs disponibles en {country} : {mobileMoney}, selon votre zone et vos besoins métier.",
      },
      {
        q: "Peut-on encaisser sur une machine automatique ?",
        a: "Oui, nous intégrons le paiement mobile sur distributeurs, bornes et machines à monnayeur avec des confirmations fiables avant délivrance.",
      },
      {
        q: "Comment éviter les transactions perdues ?",
        a: "Chaque paiement est confirmé côté serveur avant de valider la commande, avec un mécanisme de vérification en cas de coupure réseau.",
      },
    ],
    relatedArticle: { to: "/article/integrer-paiement-machine-eau-esp32-senegal", label: "Guide : paiement sur machine" },
    relatedServices: [
      { to: "/services/integration-paiement-mobile-money-machines", label: "Intégration mobile money machines" },
      { to: "/solutions/applications-metier", label: "Applications métier" },
    ],
  },
  {
    slug: "logiciel-clinique",
    name: "Logiciel de gestion de clinique",
    type: "Logiciel santé",
    desc: "logiciel de gestion de clinique : dossier patient, rendez-vous, caisse, prescriptions et stocks",
    lead:
      "Nous développons des logiciels de gestion pour les cliniques, cabinets et structures de santé de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des logiciels de gestion de clinique en {country} : dossier patient, prise de rendez-vous, caisse et facturation, prescriptions, stocks et reporting pour piloter votre structure.",
    features: [
      "Dossier patient et historique des soins",
      "Prise de rendez-vous en ligne et rappels",
      "Caisse, facturation et règlements mobiles",
      "Prescriptions et gestion des stocks",
      "Reporting d'activité et de recettes",
    ],
    faq: [
      {
        q: "Le logiciel est-il adapté aux petites cliniques ?",
        a: "Oui, il se déploie par modules : dossier patient et rendez-vous d'abord, puis caisse, stocks et reporting selon la taille de la structure.",
      },
      {
        q: "Les données patients sont-elles protégées ?",
        a: "Oui : accès par rôles, sauvegardes chiffrées et journal d'audit. Nous respectons les règles de confidentialité applicables {prep} {country}.",
      },
      {
        q: "Peut-on prendre les règlements en mobile money ?",
        a: "Oui, la caisse accepte les règlements en espèce et en mobile money ({mobileMoney}) avec un rapprochement automatique.",
      },
    ],
    relatedArticle: { to: "/article/logiciel-clinique-dentaire-senegal", label: "Guide : logiciel clinique" },
    relatedServices: [
      { to: "/secteurs/sante", label: "Secteur santé" },
      { to: "/case-study/clinic", label: "Étude de cas clinique" },
    ],
  },
  {
    slug: "gestion-flotte",
    name: "Logiciel de gestion de flotte",
    type: "Gestion flotte",
    desc: "logiciel de gestion de flotte : véhicules, conducteurs, missions, carburant, maintenance et GPS",
    lead:
      "Nous développons des logiciels de gestion de flotte pour les transporteurs et entreprises de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des logiciels de gestion de flotte en {country} : véhicules, conducteurs, missions, carburant, maintenance et suivi GPS, avec tableaux de bord et alertes.",
    features: [
      "Registre des véhicules et des conducteurs",
      "Gestion des missions et des affectations",
      "Suivi du carburant et de la maintenance",
      "Intégration GPS et alertes en temps réel",
      "Tableaux de bord de coûts et d'utilisation",
    ],
    faq: [
      {
        q: "Quels sont les gains d'un logiciel de flotte ?",
        a: "Moins de consommation inexpliquée, une maintenance planifiée, des missions tracées et une vision claire des coûts par véhicule.",
      },
      {
        q: "Peut-on suivre les véhicules en temps réel ?",
        a: "Oui, nous intégrons des solutions GPS légères avec alertes et historique des trajets, adaptées aux réseaux locaux.",
      },
      {
        q: "Convient-il aux petites flottes ?",
        a: "Oui, le logiciel s'adapte : utile dès quelques véhicules pour suivre carburant, maintenance et missions.",
      },
    ],
    relatedArticle: { to: "/article/logiciel-gestion-flotte-senegal", label: "Guide : gestion de flotte" },
    relatedServices: [
      { to: "/secteurs/transport-logistique", label: "Secteur transport & logistique" },
      { to: "/case-study/teliman-tracking-fleeti", label: "Étude de cas Teliman Fleet" },
    ],
  },
  {
    slug: "gestion-stock-caisse",
    name: "Logiciel de gestion de stock et caisse",
    type: "Stock · Caisse",
    desc: "logiciel de gestion de stock et caisse : inventaire, ventes, fournisseurs et alertes de rupture",
    lead:
      "Nous équipons les commerces, grossistes et PME de {capital} et du {country} avec des logiciels de stock et de caisse fiables.",
    quickAnswer:
      "Fallcon Tech développe des logiciels de gestion de stock et de caisse en {country} : inventaire, ventes, fournisseurs, alertes de rupture et rapports quotidiens, avec encaissements mobile money.",
    features: [
      "Inventaire et suivi des produits par dépôt",
      "Caisse avec encaissements mobile money",
      "Gestion des fournisseurs et réapprovisionnement",
      "Alertes de rupture et de péremption",
      "Rapports de ventes et de marges",
    ],
    faq: [
      {
        q: "Faut-il un logiciel de caisse dans un petit commerce ?",
        a: "Dès que vous suivez plusieurs produits et encaissements, un logiciel évite les pertes, les erreurs et donne une vision claire des ventes.",
      },
      {
        q: "Peut-on encaisser en mobile money ?",
        a: "Oui, la caisse accepte les règlements mobile money ({mobileMoney}) avec rapprochement automatique des transactions.",
      },
      {
        q: "Le logiciel fonctionne-t-il sans connexion ?",
        a: "Oui, la caisse reste opérationnelle hors-ligne et synchronise les ventes dès que la connexion revient.",
      },
    ],
    relatedArticle: { to: "/article/logiciel-gestion-stock-caisse-senegal", label: "Guide : gestion stock & caisse" },
    relatedServices: [
      { to: "/solutions/applications-metier", label: "Applications métier" },
      { to: "/services/software-development-senegal", label: "Software development" },
    ],
  },
  {
    slug: "systemes-pos-caisse",
    name: "Systèmes de caisse (POS)",
    type: "POS · Point de vente",
    desc: "systèmes de caisse (POS) : caisse tactile, tiroir-caisse, imprimante de tickets, scanner et logiciel de vente encaissant le mobile money",
    seoTitle: "Systèmes POS {place} : caisse tactile, logiciel de vente et tickets",
    seoDescription:
      "Installation de systèmes POS {place} : caisse tactile, tiroir-caisse, imprimante de tickets, scanner code-barres et logiciel de vente connecté à Wave et Orange Money. Devis sous 48 h, {intervention}.",
    lead:
      "Nous installons et paramétrons des systèmes de point de vente (POS) pour les commerces, restaurants, pharmacies et boutiques de {capital} et du {country} : matériel, logiciel de vente et encaissement mobile.",
    quickAnswer:
      "Fallcon Tech installe des systèmes POS en {country} : caisse tactile, tiroir-caisse, imprimante de tickets, lecteur code-barres, logiciel de vente et encaissement Wave / Orange Money, avec étiquetage des produits, formation des vendeurs et suivi des ventes par jour et par vendeur.",
    features: [
      "Caisse tactile avec logiciel de vente et tickets",
      "Tiroir-caisse, imprimante de tickets et lecteur code-barres",
      "Encaissement Wave, Orange Money, espèces et carte",
      "Gestion des stocks, des prix et des promotions",
      "Suivi des ventes par jour, par caisse et par vendeur",
      "Rapports de clôture et export comptable",
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un système POS ?",
        a: "POS signifie « point of sale » : c'est l'ensemble caisse tactile, tiroir-caisse, imprimante de tickets et logiciel de vente qui enregistre chaque article vendu, calcule le montant et édite le ticket. Le commerçant sait à tout moment ce qui s'est vendu, quand et par quel vendeur.",
      },
      {
        q: "Peut-on encaisser le mobile money sur la caisse ?",
        a: "Oui. La caisse encaisse Wave, Orange Money et les autres portefeuilles via un QR code ou une passerelle de paiement, et la confirmation arrive dans le logiciel. Les espèces et les cartes restent acceptées en parallèle.",
      },
      {
        q: "Le système fonctionne-t-il sans Internet ?",
        a: "Oui. La caisse continue à enregistrer les ventes hors connexion et synchronise les données dès que le réseau revient ; seul l'encaissement par mobile money nécessite une connexion au moment du paiement.",
      },
      {
        q: "Faut-il du matériel spécial ?",
        a: "Nous fournissons et installons le matériel adapté à votre activité : caisse tactile ou tablette, tiroir-caisse, imprimante thermique, scanner, et onduleur pour tenir pendant les coupures de courant.",
      },
    ],
    relatedArticle: { to: "/article/logiciel-gestion-stock-caisse-senegal", label: "Guide : gestion stock & caisse" },
    relatedServices: [
      { to: "/services/gestion-stock-caisse-senegal", label: "Stock & caisse" },
      { to: "/services/paiement-mobile-money-senegal", label: "Paiement mobile money" },
    ],
  },
  {
    slug: "facturation-electronique",
    name: "Facturation électronique normalisée (FNE)",
    type: "Conformité · Facturation",
    desc: "facturation électronique normalisée : émission des factures certifiées conformes à la réforme de la DGI, intégration à votre logiciel de gestion et archivage légal",
    seoTitle: "Facturation électronique {place} : mise en conformité FNE",
    seoDescription:
      "Mise en conformité à la facturation électronique normalisée {place} : paramétrage, factures certifiées conformes à la DGI, intégration à votre logiciel et archivage. Devis sous 48 h.",
    lead:
      "Nous mettons les entreprises et administrations de {capital} et du {country} en conformité avec la facturation électronique normalisée : émission des factures certifiées, intégration à votre outil de gestion et archivage.",
    quickAnswer:
      "Fallcon Tech met en place la facturation électronique normalisée en {country} : paramétrage de vos modèles de factures, émission de factures certifiées conformes aux exigences de la DGI, intégration à votre logiciel de gestion ou de caisse, et archivage des pièces avec traçabilité complète.",
    features: [
      "Cadrage de votre obligation et de votre périmètre",
      "Paramétrage des factures conformes (mentions, numérotation, TVA)",
      "Émission et transmission des factures certifiées",
      "Intégration à votre logiciel de gestion, de caisse ou de comptabilité",
      "Archivage des factures avec horodatage et traçabilité",
      "Formation de vos équipes facturation et comptabilité",
    ],
    faq: [
      {
        q: "Qu'est-ce que la facturation électronique normalisée ?",
        a: "C'est une facture dont le format, les mentions et la transmission respectent un cadre normalisé défini par l'administration fiscale : la facture devient une donnée lisible par les systèmes, et non plus un simple document papier ou PDF libre.",
      },
      {
        q: "Suis-je concerné par la réforme {place} ?",
        a: "Les entreprises assujetties à la TVA qui facturent des professionnels sont les premières concernées, ainsi que les administrations et leurs fournisseurs. Nous vérifions votre situation et le calendrier applicable avant tout engagement.",
      },
      {
        q: "Faut-il changer mon logiciel de gestion ?",
        a: "Pas nécessairement. Si votre outil gère déjà les factures et les paiements, nous l'intégrons aux exigences de conformité. Sinon, nous le complétons ou le remplaçons par un module de facturation conforme.",
      },
      {
        q: "Que se passe-t-il pour mes anciennes factures ?",
        a: "Nous organisons la reprise : les factures en cours sont reprises dans le nouveau circuit, et les archives sont classées pour rester opposables en cas de contrôle.",
      },
    ],
    relatedArticle: { to: "/article/digitalisation-entreprise-pme-senegal", label: "Guide : digitaliser son entreprise" },
    relatedServices: [
      { to: "/services/logiciel-sur-mesure-senegal", label: "Logiciel sur mesure" },
      { to: "/services/ged-archivage-senegal", label: "GED & archivage" },
    ],
  },
  {
    slug: "erp-odoo",
    name: "ERP et intégration Odoo",
    type: "ERP · Gestion intégrée",
    desc: "ERP et intégration Odoo : unification de la comptabilité, des ventes, des achats et des stocks dans un seul système, avec formation et reprise des données",
    seoTitle: "ERP et intégration Odoo {place} : comptabilité, ventes, stocks",
    seoDescription:
      "Mise en place d'un ERP {place} : intégration Odoo ou solution équivalente, comptabilité, ventes, achats et stocks unifiés, reprise des données et formation. Devis sous 48 h.",
    lead:
      "Nous déployons des ERP pour les PME et les groupes de {capital} et du {country} : un seul système pour la comptabilité, les ventes, les achats et les stocks.",
    quickAnswer:
      "Fallcon Tech intègre un ERP en {country}, notamment Odoo : paramétrage des modules comptabilité, ventes, achats, stocks et paie, reprise des données existantes, reprise des documents et formation des équipes — avec assistance après la mise en service.",
    features: [
      "Conception du paramétrage selon vos processus réels",
      "Modules comptabilité, ventes, achats, stocks et paie",
      "Reprise des données et des documents existants",
      "Reprise des soldes et contrôle des comptes",
      "Formation des utilisateurs par métier",
      "Assistance après la mise en service",
    ],
    faq: [
      {
        q: "Odoo ou un développement sur mesure ?",
        a: "Odoo convient quand vos processus sont proches du standard : c'est plus rapide et moins coûteux. Le développement sur mesure se justifie quand votre métier a des règles que l'ERP ne couvre pas — nous arbitrons avec vous après un atelier de cadrage.",
      },
      {
        q: "Combien de temps prend une mise en place ?",
        a: "Comptez de 4 à 12 semaines selon le nombre de modules, le volume de données à reprendre et la disponibilité de vos équipes. Nous démarrons par un module utile — la facturation ou les ventes — puis nous étendons.",
      },
      {
        q: "Nos données sont-elles reprises correctement ?",
        a: "Chaque reprise est contrôlée : nous comparons les totaux du système précédent et du nouveau (chiffre d'affaires, soldes clients, stocks) et vous faisons valider les écarts avant la bascule.",
      },
      {
        q: "Que se passe-t-il après la mise en service ?",
        a: "Nous restons disponibles pour les corrections et les ajustements, puis un contrat d'assistance prend le relais : support, mises à jour et évolutions.",
      },
    ],
    relatedArticle: { to: "/article/application-gestion-sur-mesure-senegal", label: "Guide : application de gestion sur mesure" },
    relatedServices: [
      { to: "/services/logiciel-sur-mesure-senegal", label: "Logiciel sur mesure" },
      { to: "/services/gestion-stock-caisse-senegal", label: "Stock & caisse" },
    ],
  },
  {
    slug: "reseau-cablage-informatique",
    name: "Réseau et câblage informatique",
    type: "Réseau · Infrastructure",
    desc: "réseau informatique et câblage : baie de brassage, Wi-Fi professionnel, séparation des flux et supervision de la connectivité",
    seoTitle: "Réseau informatique et câblage {place} : Wi-Fi, baie, supervision",
    seoDescription:
      "Installation de réseau informatique {place} : câblage, baie de brassage, points d'accès Wi-Fi, séparation des flux invités et supervision de la connexion. Devis sous 48 h.",
    lead:
      "Nous concevons et câblons les réseaux informatiques des bureaux, cliniques, écoles et sites industriels de {capital} et du {country} : câblage, baie, Wi-Fi et supervision.",
    quickAnswer:
      "Fallcon Tech réalise les réseaux informatiques en {country} : câblage structuré, baie de brassage, points d'accès Wi-Fi professionnels, séparation du réseau invité, adressage, et supervision de la connexion avec alertes en cas de coupure.",
    features: [
      "Étude du site et plan de câblage",
      "Câblage structuré et baie de brassage",
      "Wi-Fi professionnel avec couverture vérifiée",
      "Séparation des flux : bureaux, invités, caméras, caisse",
      "Adressage, sauvegarde de configuration et documentation",
      "Supervision de la connexion et alertes",
    ],
    faq: [
      {
        q: "Le Wi-Fi peut-il couvrir tout le bâtiment ?",
        a: "Oui, avec plusieurs points d'accès reliés par câble : c'est la seule architecture qui tient la charge quand plusieurs dizaines d'appareils sont connectés. Nous vérifions la couverture avant de valider l'installation.",
      },
      {
        q: "Peut-on séparer le réseau des clients et celui du personnel ?",
        a: "Oui, et c'est recommandé : le réseau invité est isolé, sans accès à vos serveurs, votre caisse ou vos caméras. Cela protège vos données même si un visiteur se connecte.",
      },
      {
        q: "Faut-il refaire tout le câblage existant ?",
        a: "Pas toujours. Nous testons l'existant : les liaisons conformes sont conservées, seules les liaisons défectueuses ou trop lentes sont reprises.",
      },
      {
        q: "Pouvez-vous installer la vidéosurveillance en même temps ?",
        a: "Oui : caméras, contrôle d'accès et réseau sont posés dans le même chantier, ce qui évite de réouvrir les murs et coûte moins cher que deux interventions séparées.",
      },
    ],
    relatedArticle: { to: "/article/internet-lent-fibre-dakar-solutions", label: "Guide : connexion lente, que faire" },
    relatedServices: [
      { to: "/services/infrastructure-cybersecurite-senegal", label: "Infrastructure & cybersécurité" },
      { to: "/services/maintenance-support-informatique-senegal", label: "Maintenance informatique" },
    ],
  },
  {
    slug: "videosurveillance-controle-acces",
    name: "Vidéosurveillance et contrôle d'accès",
    type: "Sécurité physique · Accès",
    desc: "vidéosurveillance et contrôle d'accès : caméras IP, enregistrement local, badges, pointage du personnel et consultation à distance",
    seoTitle: "Vidéosurveillance et contrôle d'accès {place} : caméras, badges",
    seoDescription:
      "Installation de vidéosurveillance et contrôle d'accès {place} : caméras IP, enregistrement local, badges, pointage du personnel et consultation à distance. Devis sous 48 h.",
    lead:
      "Nous installons la vidéosurveillance et le contrôle d'accès des commerces, cliniques, écoles, entrepôts et résidences de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech installe la vidéosurveillance et le contrôle d'accès en {country} : caméras IP intérieures et extérieures, enregistrement local sur disque, consultation à distance depuis le téléphone, badges et pointage du personnel, contrôle des portes et des entrées de véhicules.",
    features: [
      "Étude des points de vue et des zones à couvrir",
      "Caméras IP intérieures et extérieures, vision nocturne",
      "Enregistrement local et consultation à distance",
      "Pointeuse à badges et suivi des présences",
      "Contrôle des portes et des entrées de véhicules",
      "Contrat de maintenance et vérification des enregistrements",
    ],
    faq: [
      {
        q: "Combien de jours d'enregistrement conserve-t-on ?",
        a: "Sur un disque d'un téraoctet, comptez 10 à 15 jours avec trois caméras en définition courante ; au-delà, nous augmentons la capacité de stockage. Nous vous indiquons la durée réelle selon vos caméras et votre disque.",
      },
      {
        q: "Peut-on consulter les caméras depuis un téléphone ?",
        a: "Oui, depuis l'application du fabricant, avec un accès protégé par mot de passe. Le réseau du site doit disposer d'une connexion Internet ; nous configurons les comptes et la consultation.",
      },
      {
        q: "Le pointage remplace-t-il le registre papier ?",
        a: "Oui : chaque arrivée et départ est horodaté et transmis au logiciel, ce qui supprime les contestations d'heures et permet d'exporter les données vers la paie.",
      },
      {
        q: "Faut-il une autorisation particulière ?",
        a: "La vidéosurveillance implique des obligations d'information des personnes filmées et de conservation limitée des images. Nous vous indiquons ce qu'il faut afficher et respecter sur votre site.",
      },
    ],
    relatedArticle: { to: "/article/depannage-informatique-5-problemes-courants", label: "Guide : problèmes informatiques courants" },
    relatedServices: [
      { to: "/services/reseau-cablage-informatique-senegal", label: "Réseau & câblage" },
      { to: "/services/infrastructure-cybersecurite-senegal", label: "Infrastructure & cybersécurité" },
    ],
  },
  {
    slug: "chatbot-ia-entreprise",
    name: "Chatbot IA et assistants pour entreprises",
    type: "IA · Automatisation",
    desc: "chatbot IA et assistants : réponses automatiques aux clients sur WhatsApp et le site, prise de commande et qualification des demandes",
    seoTitle: "Chatbot IA {place} : réponses automatiques sur WhatsApp",
    seoDescription:
      "Mise en place d'un chatbot IA {place} : réponses automatiques 24 h/24 sur WhatsApp et le site, qualification des demandes, prise de rendez-vous et transfert à un humain. Devis sous 48 h.",
    lead:
      "Nous mettons en place des assistants IA pour les entreprises de {capital} et du {country} : réponses immédiates aux clients, qualification des demandes et prise de rendez-vous, sans perdre le contact humain.",
    quickAnswer:
      "Fallcon Tech déploie des chatbots IA en {country} : réponse automatique aux questions fréquentes sur WhatsApp et le site, collecte du besoin, prise de rendez-vous, envoi de catalogues ou de tarifs, et passage à un conseiller humain dès que la demande devient complexe — avec l'historique des échanges.",
    features: [
      "Analyse des questions réellement posées par vos clients",
      "Réponses automatiques sur WhatsApp et sur le site",
      "Qualification des demandes et prise de rendez-vous",
      "Envoi de catalogues, tarifs et disponibilités",
      "Passage à un conseiller humain à tout moment",
      "Tableau de bord des conversations et des demandes générées",
    ],
    faq: [
      {
        q: "Le chatbot répond-il en français courant ?",
        a: "Oui. Nous l'entraînons sur vos documents, vos tarifs et vos questions fréquentes, et nous testons les réponses en français avant la mise en service, y compris avec des fautes de frappe ou des formulations familières.",
      },
      {
        q: "Va-t-il inventer des prix ou des informations ?",
        a: "Non : le chatbot ne répond que sur la base des informations que vous validez (tarifs, horaires, disponibilités). S'il ne sait pas, il transfère la conversation à un conseiller au lieu d'improviser.",
      },
      {
        q: "Est-ce que cela remplace mon équipe commerciale ?",
        a: "Non. Il traite les questions répétitives et les demandes hors horaires, ce qui libère vos équipes pour les négociations. Chaque conversation est enregistrée et disponible pour le suivi.",
      },
      {
        q: "Quels canaux sont pris en charge ?",
        a: "WhatsApp Business en priorité, parce que c'est le canal utilisé par vos clients, plus le formulaire du site. D'autres canaux peuvent être ajoutés ensuite selon vos besoins.",
      },
    ],
    relatedArticle: { to: "/article/automatisation-whatsapp-ventes-senegal-2026", label: "Guide : automatiser les ventes WhatsApp" },
    relatedServices: [
      { to: "/services/automatisation-whatsapp-business-senegal", label: "Automatisation WhatsApp" },
      { to: "/services/application-mobile-senegal", label: "Application mobile" },
    ],
  },
  {
    slug: "hebergement-domaine-email",
    name: "Hébergement, nom de domaine et email professionnel",
    type: "Web · Messagerie",
    desc: "hébergement web, nom de domaine .sn ou .com et email professionnel : mise en service, sauvegardes, certificat et configuration des postes",
    seoTitle: "Hébergement web, domaine et email pro {place}",
    seoDescription:
      "Hébergement web, nom de domaine et email professionnel {place} : mise en service, boîtes nominatives, sauvegardes, certificat HTTPS et configuration des postes. Devis sous 48 h.",
    lead:
      "Nous prenons en charge l'hébergement de vos sites, votre nom de domaine et vos adresses email professionnelles pour les entreprises et organisations de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech met en service l'hébergement, le nom de domaine et la messagerie professionnelle en {country} : choix des noms de domaine, boîtes nominatives (direction, commercial, comptabilité), certificat HTTPS, sauvegardes automatiques et configuration sur les téléphones et les ordinateurs — le tout au nom de votre organisation.",
    features: [
      "Réservation et gestion du nom de domaine (.sn, .com, .org)",
      "Hébergement du site avec certificat HTTPS",
      "Boîtes email nominatives et alias de service",
      "Configuration sur téléphone et ordinateur",
      "Sauvegardes automatiques et restauration",
      "Supervision de la disponibilité des sites et de la messagerie",
    ],
    faq: [
      {
        q: "Le domaine et l'hébergement sont-ils à mon nom ?",
        a: "Oui. Le nom de domaine et les comptes sont créés au nom de votre organisation et vous en restez propriétaire : vous pouvez les récupérer à tout moment, sans dépendre de nous.",
      },
      {
        q: "Pourquoi une adresse email professionnelle ?",
        a: "Une adresse en @votre-entreprise est vérifiable et inspire confiance en négociation ; les adresses gratuites finissent souvent en spam et font perdre des affaires. Les boîtes nominatives évitent en plus de partager un mot de passe unique.",
      },
      {
        q: "Que se passe-t-il si mon site tombe ?",
        a: "Nous surveillons la disponibilité et intervenons : le site est sauvegardé régulièrement, ce qui permet de rétablir la dernière version valide. Un contrat de maintenance définit les délais d'intervention.",
      },
      {
        q: "Puis-je garder mon adresse actuelle ?",
        a: "Oui. Nous transférons les anciens messages et configurons la redirection de l'ancienne adresse vers la nouvelle, sans perdre les emails en cours.",
      },
    ],
    relatedArticle: { to: "/article/hebergement-web-senegal-guide-choisir-serveur", label: "Guide : choisir son hébergement" },
    relatedServices: [
      { to: "/services/creation-site-web-senegal", label: "Création de site web" },
      { to: "/services/maintenance-support-informatique-senegal", label: "Maintenance informatique" },
    ],
  },
  {
    slug: "suivi-projets-ong",
    name: "Logiciel de suivi de projets ONG",
    type: "Suivi de projets",
    desc: "logiciel de suivi de projets ONG : activités, bénéficiaires, justificatifs et reporting bailleurs",
    lead:
      "Nous développons des outils de suivi de projets pour les ONG et programmes intervenant à {capital} et dans tout le pays.",
    quickAnswer:
      "Fallcon Tech développe des logiciels de suivi de projets pour les ONG en {country} : activités, bénéficiaires, justificatifs, indicateurs et reporting pour les bailleurs, utilisables même hors-ligne.",
    features: [
      "Planification des activités et des jalons",
      "Suivi des bénéficiaires et des zones d'intervention",
      "Collecte des justificatifs et des pièces",
      "Indicateurs et rapports pour les bailleurs",
      "Mode hors-ligne adapté au terrain",
    ],
    faq: [
      {
        q: "Le logiciel est-il utilisable sur le terrain sans connexion ?",
        a: "Oui, l'application mobile et la version terrain fonctionnent hors-ligne et synchronisent les données dès le retour du réseau.",
      },
      {
        q: "Peut-on produire les rapports demandés par les bailleurs ?",
        a: "Oui, les indicateurs sont configurés avec vous et les rapports s'exportent au format demandé par vos bailleurs.",
      },
      {
        q: "Comment sécuriser les données sensibles des bénéficiaires ?",
        a: "Accès par rôles, chiffrement et sauvegardes régulières : nous appliquons les bonnes pratiques de protection des données personnelles.",
      },
    ],
    relatedArticle: { to: "/article/digitalisation-entreprise-pme-senegal", label: "Guide : digitalisation d'entreprise" },
    relatedServices: [
      { to: "/secteurs/ong-projets", label: "Secteur ONG & projets" },
      { to: "/solutions/applications-metier", label: "Applications métier" },
    ],
  },
  {
    slug: "gestion-ecole-formation",
    name: "Logiciel de gestion d'école et de formation",
    type: "Éducation · Formation",
    desc: "logiciel de gestion d'école et de formation : inscriptions, paiements, présences et dossiers",
    lead:
      "Nous développons des logiciels de gestion pour les écoles, centres de formation et instituts de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des logiciels de gestion d'école et de formation en {country} : inscriptions, paiements, présences, dossiers des apprenants et bulletins, avec rapports pour la direction.",
    features: [
      "Inscriptions et dossiers des apprenants",
      "Paiements des frais et relances",
      "Suivi des présences et des résultats",
      "Emplois du temps et communication",
      "Bulletins et rapports pour la direction",
    ],
    faq: [
      {
        q: "Le logiciel convient-il aux petits centres de formation ?",
        a: "Oui, il se déploie par modules : inscriptions et paiements d'abord, puis présences, résultats et communication.",
      },
      {
        q: "Peut-on suivre les paiements des frais ?",
        a: "Oui, avec un registre des paiements, des relances automatiques et des encaissements mobile money ({mobileMoney}).",
      },
      {
        q: "Les parents peuvent-ils suivre les résultats ?",
        a: "Selon vos besoins, nous pouvons ouvrir un espace parent avec accès aux présences, notes et communications.",
      },
    ],
    relatedArticle: { to: "/article/digitalisation-entreprise-pme-senegal", label: "Guide : digitalisation d'entreprise" },
    relatedServices: [
      { to: "/secteurs/education-formation", label: "Secteur éducation & formation" },
      { to: "/solutions/applications-metier", label: "Applications métier" },
    ],
  },
  {
    slug: "boutique-en-ligne",
    name: "Création de boutique en ligne",
    type: "E-commerce",
    desc: "création de boutique en ligne : catalogue, paiement mobile money, livraison locale et SEO e-commerce",
    seoTitle: "Création de boutique en ligne & e-commerce {place} | Fallcon Tech",
    lead:
      "Nous créons des boutiques en ligne pour les commerces de {capital} et du {country}, avec paiement mobile et livraison locale.",
    quickAnswer:
      "Fallcon Tech crée des boutiques en ligne en {country} : catalogue, panier, paiement mobile money ({mobileMoney}), gestion des commandes et des livraisons locales, avec base SEO e-commerce.",
    features: [
      "Catalogue produits et fiches optimisées",
      "Paiement mobile money et livraison locale",
      "Gestion des commandes et des stocks",
      "SEO e-commerce : catégories, fiches, maillage",
      "Formation pour gérer votre boutique",
    ],
    faq: [
      {
        q: "Quel est le coût d'une boutique en ligne ?",
        a: "Le budget dépend du nombre de produits, des intégrations (paiement, livraison) et du design. Nous chiffrons après le cadrage de votre catalogue.",
      },
      {
        q: "Quels moyens de paiement accepte la boutique ?",
        a: "La boutique accepte le paiement mobile money ({mobileMoney}) et peut intégrer les cartes selon vos besoins.",
      },
      {
        q: "Comment être visible sur Google ?",
        a: "Nous intégrons les bases du SEO e-commerce : structure des catégories, fiches produits optimisées, vitesse et sitemap.",
      },
    ],
    relatedArticle: { to: "/article/creer-boutique-en-ligne-senegal", label: "Guide : créer une boutique en ligne" },
    relatedServices: [
      { to: "/services/creation-site-web-dakar", label: "Création de site web" },
      { to: "/services/agence-seo-senegal", label: "Agence SEO" },
    ],
  },
  {
    slug: "seo-referencement",
    name: "Référencement SEO sur Google",
    type: "SEO · Référencement",
    desc: "référencement SEO : audit, optimisation on-page, contenus, maillage interne et suivi Google",
    lead:
      "Nous améliorons le référencement Google des organisations de {capital} et du {country} : plus de visibilité, plus de demandes.",
    quickAnswer:
      "Fallcon Tech améliore le référencement Google en {country} : audit, optimisation des pages, contenus ciblés, maillage interne et suivi des performances dans Search Console.",
    features: [
      "Audit technique et contenu de votre site",
      "Optimisation des titres, pages et contenus",
      "Contenus ciblés sur les recherches locales",
      "SEO local et Google Business Profile",
      "Suivi des performances et rapport mensuel",
    ],
    faq: [
      {
        q: "Combien de temps pour voir des résultats SEO ?",
        a: "Comptez 2 à 4 mois pour les premières améliorations visibles, puis une progression continue. Le SEO est un investissement de fond.",
      },
      {
        q: "Le SEO local est-il important ?",
        a: "Oui, si vos clients cherchent des services près d'eux : Google Business Profile et contenus localisés génèrent des demandes qualifiées.",
      },
      {
        q: "Travaillez-vous avec les outils Google ?",
        a: "Oui, nous utilisons Google Search Console et Analytics pour mesurer, prioriser et vérifier chaque action.",
      },
    ],
    relatedArticle: { to: "/article/referencement-google-senegal-plan-90-jours", label: "Guide : plan SEO 90 jours" },
    relatedServices: [
      { to: "/services/agence-seo-senegal", label: "Agence SEO Sénégal" },
      { to: "/services/audit-seo-professionnel-senegal", label: "Audit SEO professionnel" },
    ],
  },
  {
    slug: "maintenance-support-informatique",
    name: "Maintenance et support informatique",
    type: "Maintenance IT",
    desc: "maintenance et support informatique : assistance à distance, maintenance préventive, sauvegardes et monitoring",
    lead:
      "Nous assurons la maintenance et le support informatique des organisations de {capital} et du {country}, à distance et sur site.",
    quickAnswer:
      "Fallcon Tech assure la maintenance et le support informatique en {country} : assistance à distance, maintenance préventive, sauvegardes vérifiées, monitoring et contrats adaptés aux PME et administrations.",
    features: [
      "Assistance à distance et interventions sur site",
      "Maintenance préventive des postes et serveurs",
      "Sauvegardes vérifiées et restauration testée",
      "Monitoring et alertes de panne",
      "Contrats de support adaptés à votre taille",
    ],
    faq: [
      {
        q: "Proposez-vous des contrats de support ?",
        a: "Oui, des formules mensuelles selon votre parc : nombre de postes, fréquence d'intervention, sauvegardes et niveau de réactivité.",
      },
      {
        q: "Comment se passe l'assistance à distance ?",
        a: "Connexion sécurisée à votre poste ou serveur, diagnostic, résolution et compte rendu. L'intervention sur site est organisée si nécessaire.",
      },
      {
        q: "Que faire en cas de panne critique ?",
        a: "Nos contrats incluent des niveaux de réactivité : nous traitons en priorité les pannes bloquantes pour votre activité.",
      },
    ],
    relatedArticle: { to: "/article/maintenance-site-web-business-senegal", label: "Guide : maintenance informatique" },
    relatedServices: [
      { to: "/solutions/infrastructure-cybersecurite", label: "Infrastructure & cybersécurité" },
      { to: "/article/prix-maintenance-informatique-senegal-2026", label: "Prix maintenance informatique" },
    ],
  },
  {
    slug: "iot-embarque",
    name: "Solutions IoT et objets connectés",
    type: "IoT · Embarqué",
    desc: "solutions IoT et objets connectés : capteurs, contrôle à distance, tableaux de bord et machines intelligentes",
    lead:
      "Nous concevons des solutions IoT et embarquées pour les industriels, distributeurs et opérateurs de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des solutions IoT en {country} : capteurs, contrôle à distance, tableaux de bord temps réel, machines intelligentes avec paiement mobile et maintenance prédictive.",
    features: [
      "Capteurs et acquisition de données terrain",
      "Contrôle à distance et mises à jour OTA",
      "Tableaux de bord temps réel",
      "Machines intelligentes avec paiement mobile",
      "Télémétrie et maintenance prédictive",
    ],
    faq: [
      {
        q: "Quels projets IoT réalisez-vous ?",
        a: "Comptage et distribution (machines à eau, distributeurs), télémétrie, supervision de parcs d'équipements et intégration du paiement mobile.",
      },
      {
        q: "Les solutions fonctionnent-elles avec une connexion instable ?",
        a: "Oui, les équipements stockent les données localement et synchronisent dès que la connexion revient ; les paiements sont confirmés côté serveur.",
      },
      {
        q: "Peut-on intégrer le paiement mobile sur une machine ?",
        a: "Oui, c'est notre spécialité : paiement Wave, Orange Money ou autres ({mobileMoney}) sur distributeurs et machines à monnayeur.",
      },
    ],
    relatedArticle: { to: "/article/developpement-iot-embarque-senegal-arduino-esp32", label: "Guide : IoT & embarqué" },
    relatedServices: [
      { to: "/services/integration-paiement-mobile-money-machines", label: "Intégration mobile money machines" },
      { to: "/solutions/applications-metier", label: "Applications métier" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Filières (secteurs d'activité)
// ---------------------------------------------------------------------------
export const GEO_SECTEURS = [
  {
    slug: "sante",
    name: "le secteur de la santé",
    type: "Santé",
    desc: "dossier patient, rendez-vous, caisse, stocks et paiement mobile pour les structures de santé",
    lead:
      "Nous équipons les cliniques, hôpitaux, cabinets et structures de santé de {capital} et du {country} avec des solutions numériques adaptées au terrain.",
    quickAnswer:
      "Fallcon Tech accompagne le secteur de la santé en {country} : logiciels de gestion de clinique, dossier patient, rendez-vous en ligne, caisse avec paiement mobile ({mobileMoney}), stocks et reporting pour la direction.",
    features: [
      "Logiciel de gestion de clinique et dossier patient",
      "Prise de rendez-vous en ligne et rappels",
      "Caisse, facturation et règlements mobile money",
      "Gestion des stocks de médicaments et consommables",
      "Reporting d'activité et de recettes",
    ],
    faq: [
      {
        q: "Vos logiciels conviennent-ils aux petites structures de santé ?",
        a: "Oui, ils se déploient par modules : dossier patient et rendez-vous d'abord, puis caisse, stocks et reporting selon la taille de la structure.",
      },
      {
        q: "Les données des patients sont-elles sécurisées ?",
        a: "Oui : accès par rôles, sauvegardes chiffrées et journal d'audit, dans le respect des règles de confidentialité applicables {prep} {country}.",
      },
      {
        q: "Peut-on encaisser les soins en mobile money ?",
        a: "Oui, la caisse accepte les règlements mobile money ({mobileMoney}) avec rapprochement automatique des transactions.",
      },
    ],
    relatedArticle: { to: "/article/logiciel-clinique-dentaire-senegal", label: "Guide : logiciel de gestion de clinique" },
    competenceLinks: ["logiciel-clinique", "gestion-stock-caisse", "ged-archivage"],
  },
  {
    slug: "education-formation",
    name: "l'éducation et la formation",
    type: "Éducation",
    desc: "inscriptions, paiements, présences et dossiers pour écoles, centres de formation et instituts",
    lead:
      "Nous développons des logiciels de gestion pour les écoles, centres de formation et instituts de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour l'éducation et la formation en {country} : inscriptions, paiements des frais, présences, dossiers des apprenants, bulletins et communication avec les familles.",
    features: [
      "Inscriptions et dossiers des apprenants",
      "Paiements des frais et relances automatiques",
      "Suivi des présences et des résultats",
      "Emplois du temps et communication",
      "Bulletins et rapports pour la direction",
    ],
    faq: [
      {
        q: "Le logiciel convient-il aux petits centres de formation ?",
        a: "Oui, il se déploie par modules : inscriptions et paiements d'abord, puis présences, résultats et communication.",
      },
      {
        q: "Peut-on suivre les paiements des frais de scolarité ?",
        a: "Oui, avec un registre des paiements, des relances automatiques et des encaissements mobile money ({mobileMoney}).",
      },
      {
        q: "Les parents peuvent-ils suivre la scolarité ?",
        a: "Selon vos besoins, nous ouvrons un espace parent avec accès aux présences, notes et communications.",
      },
    ],
    relatedArticle: { to: "/article/digitalisation-entreprise-pme-senegal", label: "Guide : digitaliser une organisation" },
    competenceLinks: ["gestion-ecole-formation", "paiement-mobile-money", "creation-site-web"],
  },
  {
    slug: "ong-projets",
    name: "les ONG et les programmes",
    type: "ONG & programmes",
    desc: "suivi des activités, bénéficiaires, justificatifs et reporting pour les ONG et bailleurs",
    lead:
      "Nous développons des outils de suivi de projets pour les ONG et programmes intervenant à {capital} et dans tout le pays.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour les ONG en {country} : suivi des activités et des bénéficiaires, collecte des justificatifs, indicateurs et rapports pour les bailleurs, utilisables même hors-ligne.",
    features: [
      "Planification des activités et des jalons",
      "Suivi des bénéficiaires et des zones d'intervention",
      "Collecte des justificatifs et des pièces",
      "Indicateurs et rapports pour les bailleurs",
      "Mode hors-ligne adapté au terrain",
    ],
    faq: [
      {
        q: "Le suivi fonctionne-t-il sans connexion sur le terrain ?",
        a: "Oui, les versions mobiles et terrain fonctionnent hors-ligne et synchronisent les données dès le retour du réseau.",
      },
      {
        q: "Peut-on produire les rapports demandés par les bailleurs ?",
        a: "Oui, les indicateurs sont configurés avec vous et les rapports s'exportent au format demandé.",
      },
      {
        q: "Comment protéger les données des bénéficiaires ?",
        a: "Accès par rôles, chiffrement et sauvegardes régulières, selon les bonnes pratiques de protection des données personnelles.",
      },
    ],
    relatedArticle: { to: "/article/digitalisation-entreprise-pme-senegal", label: "Guide : digitaliser une organisation" },
    competenceLinks: ["suivi-projets-ong", "ged-archivage", "gec-courrier"],
  },
  {
    slug: "transport-logistique",
    name: "le transport et la logistique",
    type: "Transport & logistique",
    desc: "gestion de flotte, missions, carburant, maintenance et suivi GPS pour les transporteurs",
    lead:
      "Nous développons des logiciels de gestion de flotte pour les transporteurs et entreprises logistiques de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour le transport et la logistique en {country} : gestion de flotte, missions, carburant, maintenance, suivi GPS et tableaux de bord de coûts.",
    features: [
      "Registre des véhicules et des conducteurs",
      "Gestion des missions et des affectations",
      "Suivi du carburant et de la maintenance",
      "Intégration GPS et alertes en temps réel",
      "Tableaux de bord de coûts et d'utilisation",
    ],
    faq: [
      {
        q: "Quels gains pour une entreprise de transport ?",
        a: "Moins de consommation inexpliquée, une maintenance planifiée, des missions tracées et une vision claire des coûts par véhicule.",
      },
      {
        q: "Peut-on suivre les véhicules en temps réel ?",
        a: "Oui, nous intégrons des solutions GPS légères avec alertes et historique des trajets, adaptées aux réseaux locaux.",
      },
      {
        q: "Le logiciel convient-il aux petites flottes ?",
        a: "Oui, il est utile dès quelques véhicules pour suivre carburant, maintenance et missions.",
      },
    ],
    relatedArticle: { to: "/article/logiciel-gestion-flotte-senegal", label: "Guide : logiciel de gestion de flotte" },
    competenceLinks: ["gestion-flotte", "logiciel-sur-mesure", "iot-embarque"],
  },
  {
    slug: "secteur-public",
    name: "le secteur public",
    type: "Secteur public",
    desc: "courrier, registres, dématérialisation des procédures et services aux usagers pour les administrations",
    lead:
      "Nous accompagnons les administrations, mairies et collectivités de {capital} et du {country} dans la digitalisation de leurs procédures.",
    quickAnswer:
      "Fallcon Tech accompagne le secteur public en {country} : GEC et GED, registres numériques, parapheur électronique, dématérialisation des procédures et formation des agents.",
    features: [
      "Gestion électronique du courrier (GEC) et GED",
      "Registres numériques (courrier, délibérations, actes)",
      "Parapheur et circuits de validation",
      "Dématérialisation des procédures et formulaires",
      "Formation des agents et conduite du changement",
    ],
    faq: [
      {
        q: "Par où commencer la digitalisation d'une administration ?",
        a: "Par un diagnostic : identifier les procédures les plus lourdes (courrier, dossiers, délibérations) et les digitaliser une par une.",
      },
      {
        q: "Les solutions s'intègrent-elles aux outils existants ?",
        a: "Oui : import des données existantes, formats standards et interopérabilité avec les outils déjà utilisés par les services.",
      },
      {
        q: "Comment gérez-vous la conduite du changement ?",
        a: "Formation, accompagnement sur le terrain et écrans simples : la solution doit être plus rapide à utiliser que le papier.",
      },
    ],
    relatedArticle: { to: "/article/digitalisation-services-publics-senegal", label: "Guide : digitalisation des services publics" },
    competenceLinks: ["gec-courrier", "dematerialisation-marches-publics", "digitalisation-administrations"],
  },
  {
    slug: "commerce-retail",
    name: "le commerce et la distribution",
    type: "Commerce & retail",
    desc: "caisse, stock, boutique en ligne et paiement mobile pour les commerces et distributeurs",
    lead:
      "Nous équipons les commerces, grossistes et distributeurs de {capital} et du {country} avec des outils de vente et de gestion fiables.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour le commerce et la distribution en {country} : caisse, gestion de stock, boutique en ligne et encaissements mobile money ({mobileMoney}).",
    features: [
      "Caisse avec encaissements mobile money",
      "Inventaire et suivi des produits par dépôt",
      "Boutique en ligne et gestion des commandes",
      "Gestion des fournisseurs et réapprovisionnement",
      "Rapports de ventes et de marges",
    ],
    faq: [
      {
        q: "Faut-il un logiciel de caisse dans un commerce ?",
        a: "Dès que vous suivez plusieurs produits et encaissements, un logiciel évite les pertes, les erreurs et donne une vision claire des ventes.",
      },
      {
        q: "Peut-on vendre en ligne et encaisser en mobile money ?",
        a: "Oui : boutique en ligne, paiement mobile money ({mobileMoney}) et gestion des livraisons locales.",
      },
      {
        q: "Le logiciel fonctionne-t-il sans connexion ?",
        a: "Oui, la caisse reste opérationnelle hors-ligne et synchronise les ventes dès le retour du réseau.",
      },
    ],
    relatedArticle: { to: "/article/logiciel-gestion-stock-caisse-senegal", label: "Guide : gestion stock & caisse" },
    competenceLinks: ["gestion-stock-caisse", "boutique-en-ligne", "paiement-mobile-money"],
  },
  {
    slug: "banque-microfinance",
    name: "la banque et la microfinance",
    type: "Banque & microfinance",
    desc: "dossiers clients, crédits, épargne, recouvrement et reporting pour institutions financières",
    lead:
      "Nous développons des logiciels de gestion pour les banques, microfinances et institutions financières de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour la banque et la microfinance en {country} : dossiers clients, crédits, épargne, recouvrement et reporting, avec intégration du mobile money ({mobileMoney}).",
    features: [
      "Dossiers clients et agents de crédit",
      "Gestion des crédits, échéances et recouvrement",
      "Épargne et comptes internes",
      "Intégration du mobile money ({mobileMoney})",
      "Reporting prudentiel et tableaux de bord",
    ],
    faq: [
      {
        q: "Vos solutions conviennent-elles aux petites structures ?",
        a: "Oui, elles s'adaptent aux mutuelles, caisses villageoises et microfinances comme aux structures plus grandes.",
      },
      {
        q: "Peut-on encaisser les remboursements en mobile money ?",
        a: "Oui, les remboursements et dépôts via mobile money ({mobileMoney}) sont intégrés avec rapprochement automatique.",
      },
      {
        q: "Comment sécuriser les données financières ?",
        a: "Accès par rôles, traçabilité complète, sauvegardes chiffrées et contrôle des opérations sensibles.",
      },
    ],
    relatedArticle: { to: "/article/application-gestion-sur-mesure-senegal", label: "Guide : application de gestion sur mesure" },
    competenceLinks: ["logiciel-sur-mesure", "paiement-mobile-money", "infrastructure-cybersecurite"],
  },
  {
    slug: "industrie",
    name: "l'industrie et la production",
    type: "Industrie",
    desc: "suivi de production, stocks, maintenance des équipements et IoT pour les industriels",
    lead:
      "Nous équipons les industriels et producteurs de {capital} et du {country} avec des outils de suivi de production et d'équipements.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour l'industrie en {country} : suivi de production, gestion des stocks, maintenance des équipements et capteurs IoT pour la télémétrie.",
    features: [
      "Suivi de la production et des ordres de fabrication",
      "Gestion des stocks matières et produits",
      "Maintenance préventive des équipements",
      "Capteurs IoT et télémétrie",
      "Tableaux de bord de performance",
    ],
    faq: [
      {
        q: "Le suivi de production est-il adapté aux petites unités ?",
        a: "Oui, il se déploie progressivement : production, stocks, puis maintenance et capteurs selon vos priorités.",
      },
      {
        q: "Peut-on surveiller les machines à distance ?",
        a: "Oui, avec des capteurs et une supervision temps réel qui alertent avant les pannes (maintenance prédictive).",
      },
      {
        q: "Quels sont les premiers gains ?",
        a: "Moins de ruptures de stock, des pannes anticipées et une vision claire de la production et des coûts.",
      },
    ],
    relatedArticle: { to: "/article/telemetrie-maintenance-predictive-iot-senegal", label: "Guide : télémétrie & maintenance prédictive" },
    competenceLinks: ["gestion-stock-caisse", "iot-embarque", "logiciel-sur-mesure"],
  },
  {
    slug: "agriculture",
    name: "l'agriculture et l'agroalimentaire",
    type: "Agriculture",
    desc: "suivi des exploitations, coopératives, achats, stocks et paiements pour la filière agro",
    lead:
      "Nous développons des outils de gestion pour les exploitations, coopératives et transformateurs agricoles de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour l'agriculture et l'agroalimentaire en {country} : suivi des exploitations et des coopératives, achats, stocks, paiements et traçabilité.",
    features: [
      "Registre des exploitations et des producteurs",
      "Achats, pesées et paiements aux producteurs",
      "Gestion des stocks et de la transformation",
      "Paiements mobile money ({mobileMoney})",
      "Traçabilité et rapports de campagne",
    ],
    faq: [
      {
        q: "Comment gérer les paiements aux producteurs ?",
        a: "Les achats et pesées sont enregistrés sur le terrain et les paiements sont réalisés en mobile money ({mobileMoney}) avec un historique complet.",
      },
      {
        q: "Le suivi fonctionne-t-il en zone rurale ?",
        a: "Oui, les saisies fonctionnent hors-ligne et se synchronisent dès le retour du réseau.",
      },
      {
        q: "Peut-on tracer une production jusqu'à la vente ?",
        a: "Oui : chaque lot est suivi de la collecte à la transformation et à la vente, avec les documents associés.",
      },
    ],
    relatedArticle: { to: "/article/digitalisation-entreprise-pme-senegal", label: "Guide : digitaliser une organisation" },
    competenceLinks: ["suivi-projets-ong", "gestion-stock-caisse", "paiement-mobile-money"],
  },
  {
    slug: "immobilier-btp",
    name: "l'immobilier et le BTP",
    type: "Immobilier & BTP",
    desc: "gestion locative, suivi des chantiers, contrats et paiements pour promoteurs et agences",
    lead:
      "Nous développons des logiciels de gestion pour les promoteurs, agences immobilières et entreprises du BTP de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour l'immobilier et le BTP en {country} : gestion locative, suivi des chantiers, contrats, encaissements et reporting.",
    features: [
      "Gestion locative : biens, baux, loyers",
      "Suivi des chantiers et des phases",
      "Contrats et documents centralisés",
      "Encaissements mobile money ({mobileMoney})",
      "Tableaux de bord de trésorerie",
    ],
    faq: [
      {
        q: "Le logiciel convient-il aux petites agences ?",
        a: "Oui, il se déploie par modules : biens et loyers d'abord, puis chantiers, contrats et reporting.",
      },
      {
        q: "Peut-on encaisser les loyers en mobile money ?",
        a: "Oui, les loyers et frais peuvent être réglés en mobile money ({mobileMoney}) avec rapprochement automatique.",
      },
      {
        q: "Comment suivre plusieurs chantiers ?",
        a: "Chaque chantier a son avancement, ses documents et ses coûts, visibles dans un tableau de bord unique.",
      },
    ],
    relatedArticle: { to: "/article/application-gestion-sur-mesure-senegal", label: "Guide : application de gestion sur mesure" },
    competenceLinks: ["logiciel-sur-mesure", "paiement-mobile-money", "creation-site-web"],
  },
  {
    slug: "hotelerie-tourisme",
    name: "l'hôtellerie et le tourisme",
    type: "Hôtellerie & tourisme",
    desc: "réservations, séjours, caisse, présence en ligne et paiements pour hôtels et agences",
    lead:
      "Nous équipons les hôtels, restaurants et agences de tourisme de {capital} et du {country} avec des outils de réservation et de gestion.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour l'hôtellerie et le tourisme en {country} : réservations, gestion des séjours, caisse et paiement mobile ({mobileMoney}), site web et présence en ligne.",
    features: [
      "Réservations en ligne et gestion des séjours",
      "Caisse et encaissements mobile money",
      "Site web et présence sur Google",
      "Gestion des chambres et du personnel",
      "Rapports d'occupation et de revenus",
    ],
    faq: [
      {
        q: "Peut-on prendre les réservations en ligne ?",
        a: "Oui, avec un système de réservation simple sur votre site et une confirmation automatique par WhatsApp.",
      },
      {
        q: "Quels moyens de paiement pour les clients ?",
        a: "Espèces, cartes et mobile money ({mobileMoney}) selon vos besoins, avec un rapprochement automatique.",
      },
      {
        q: "Comment attirer plus de clients sur Google ?",
        a: "Nous optimisons votre présence : site rapide, fiche Google Business Profile et contenus localisés sur votre ville.",
      },
    ],
    relatedArticle: { to: "/article/creer-site-web-professionnel-dakar", label: "Guide : créer un site web professionnel" },
    competenceLinks: ["creation-site-web", "seo-referencement", "boutique-en-ligne"],
  },
  {
    slug: "medias-communication",
    name: "les médias et la communication",
    type: "Médias & communication",
    desc: "sites d'information, plateformes éditoriales, gestion des contenus et audiences",
    lead:
      "Nous concevons des plateformes numériques pour les médias, agences de communication et éditeurs de {capital} et du {country}.",
    quickAnswer:
      "Fallcon Tech développe des solutions pour les médias et la communication en {country} : sites d'information rapides, plateformes éditoriales, gestion des contenus et mesures d'audience.",
    features: [
      "Sites d'information rapides et mobile-first",
      "Plateformes éditoriales et gestion des contenus",
      "Optimisation SEO et performance",
      "Newsletters et intégrations WhatsApp",
      "Mesure d'audience et tableaux de bord",
    ],
    faq: [
      {
        q: "Votre plateforme gère-t-elle de gros volumes de contenus ?",
        a: "Oui, l'architecture est conçue pour les sites d'information avec des temps de chargement rapides, même en 3G/4G.",
      },
      {
        q: "Peut-on monétiser avec la publicité ?",
        a: "Oui, nous intégrons les formats publicitaires et les statistiques d'audience nécessaires à la régie.",
      },
      {
        q: "Le site sera-t-il bien positionné sur Google ?",
        a: "Oui : performance, SEO technique, contenus structurés et vitesse sont au cœur de nos développements.",
      },
    ],
    relatedArticle: { to: "/article/optimisation-vitesse-site-seo-conversions", label: "Guide : vitesse et conversions" },
    competenceLinks: ["creation-site-web", "developpement-web", "seo-referencement"],
  },
];

// ---------------------------------------------------------------------------
// Villes (pages locales — Sénégal + villes clés de la sous-région)
// ---------------------------------------------------------------------------
export const GEO_CITIES = [
  {
    slug: "thies",
    name: "Thiès",
    countrySlug: "senegal",
    note: "Deuxième ville du Sénégal, Thiès est un pôle ferroviaire et industriel avec une forte demande de digitalisation des commerces et des services.",
  },
  {
    slug: "saint-louis",
    name: "Saint-Louis",
    countrySlug: "senegal",
    note: "Ancienne capitale, Saint-Louis est un pôle touristique et universitaire : hôtels, écoles et services publics modernisent leur gestion.",
  },
  {
    slug: "touba",
    name: "Touba",
    countrySlug: "senegal",
    note: "Ville sainte et grand centre commercial, Touba concentre une forte activité de commerce et de transport qui gagne à être digitalisée.",
  },
  {
    slug: "kaolack",
    name: "Kaolack",
    countrySlug: "senegal",
    note: "Carrefour commercial du bassin arachidier, Kaolack regroupe grossistes et PME qui modernisent leurs outils de gestion.",
  },
  {
    slug: "ziguinchor",
    name: "Ziguinchor",
    countrySlug: "senegal",
    note: "Capitale de la Casamance, Ziguinchor allie tourisme, agroalimentaire et services publics en pleine digitalisation.",
  },
  {
    slug: "mbour",
    name: "Mbour",
    countrySlug: "senegal",
    note: "Station balnéaire en plein essor, Mbour compte hôtels, commerces et acteurs du tourisme qui renforcent leur présence numérique.",
  },
  {
    slug: "rufisque",
    name: "Rufisque",
    countrySlug: "senegal",
    note: "Ville industrielle proche de Dakar, Rufisque abrite des PME et des services qui digitalisent leurs processus.",
  },
  {
    slug: "tambacounda",
    name: "Tambacounda",
    countrySlug: "senegal",
    note: "Carrefour de l'est du Sénégal, Tambacounda est un centre d'échanges agricoles et d'élevage en pleine modernisation.",
  },
  {
    slug: "abidjan",
    name: "Abidjan",
    countrySlug: "cote-divoire",
    note: "Capitale économique de la Côte d'Ivoire et plus grande ville francophone d'Afrique de l'Ouest, Abidjan concentre sièges d'entreprises et institutions.",
  },
  {
    slug: "bamako",
    name: "Bamako",
    countrySlug: "mali",
    note: "Capitale du Mali sur le fleuve Niger, Bamako regroupe administrations, commerces et organisations qui digitalisent leurs outils.",
  },
  {
    slug: "douala",
    name: "Douala",
    countrySlug: "cameroun",
    note: "Capitale économique du Cameroun et premier port du pays, Douala est le cœur des affaires et de l'industrie camerounaises.",
  },
  {
    slug: "cotonou",
    name: "Cotonou",
    countrySlug: "benin",
    note: "Capitale économique du Bénin, Cotonou est un grand pôle portuaire et commercial où la digitalisation progresse rapidement.",
  },
  {
    slug: "ouagadougou",
    name: "Ouagadougou",
    countrySlug: "burkina-faso",
    note: "Capitale du Burkina Faso, Ouagadougou concentre administrations, banques, écoles et PME engagées dans la digitalisation de leurs services.",
  },
  {
    slug: "bobo-dioulasso",
    name: "Bobo-Dioulasso",
    countrySlug: "burkina-faso",
    note: "Deuxième ville du Burkina Faso et grand carrefour commercial de l'Ouest, Bobo-Dioulasso rassemble grossistes, transporteurs et commerces à moderniser.",
  },
  {
    slug: "bouake",
    name: "Bouaké",
    countrySlug: "cote-divoire",
    note: "Deuxième ville de Côte d'Ivoire et pôle industriel du centre, Bouaké voit ses commerces et ses écoles s'équiper en outils numériques de gestion.",
  },
  {
    slug: "yamoussoukro",
    name: "Yamoussoukro",
    countrySlug: "cote-divoire",
    note: "Capitale politique de la Côte d'Ivoire, Yamoussoukro abrite administrations, institutions et établissements de formation qui digitalisent leurs procédures.",
  },
  {
    slug: "san-pedro",
    name: "San-Pédro",
    countrySlug: "cote-divoire",
    note: "Port de San-Pédro : deuxième port de Côte d'Ivoire, il vit du cacao, du bois et de la logistique, avec des entreprises qui ont besoin d'outils de suivi et de facturation.",
  },
  {
    slug: "sikasso",
    name: "Sikasso",
    countrySlug: "mali",
    note: "Deuxième ville du Mali et capitale du coton, Sikasso réunit coopératives, transporteurs et commerçants qui gèrent encore beaucoup au papier.",
  },
  {
    slug: "segou",
    name: "Ségou",
    countrySlug: "mali",
    note: "Ségou, sur le fleuve Niger, est un pôle agricole et commercial du Mali où coopératives et PME cherchent à structurer leur gestion.",
  },
  {
    slug: "niamey",
    name: "Niamey",
    countrySlug: "niger",
    note: "Capitale du Niger, Niamey concentre les administrations, banques, projets de développement et entreprises qui pilotent leurs activités à distance.",
  },
  {
    slug: "zinder",
    name: "Zinder",
    countrySlug: "niger",
    note: "Grande ville commerciale de l'est du Niger, Zinder vit du commerce transfrontalier et du bétail, avec des acteurs qui gagnent à digitaliser leurs ventes.",
  },
  {
    slug: "lome",
    name: "Lomé",
    countrySlug: "togo",
    note: "Capitale du Togo et pôle portuaire de la sous-région, Lomé est un centre d'affaires où banques, commerces et écoles investissent dans le numérique.",
  },
  {
    slug: "kara",
    name: "Kara",
    countrySlug: "togo",
    note: "Deuxième ville du Togo, Kara est un carrefour agricole et commercial du nord, avec des structures qui ont besoin de suivi de stock et de facturation.",
  },
  {
    slug: "porto-novo",
    name: "Porto-Novo",
    countrySlug: "benin",
    note: "Capitale du Bénin, Porto-Novo abrite les administrations et de nombreux établissements scolaires qui modernisent leur gestion.",
  },
  {
    slug: "parakou",
    name: "Parakou",
    countrySlug: "benin",
    note: "Premier centre commercial du nord du Bénin, Parakou vit du coton, du transport et du commerce, avec des entreprises qui digitalisent leurs opérations.",
  },
  {
    slug: "conakry",
    name: "Conakry",
    countrySlug: "guinee",
    note: "Capitale de la Guinée, Conakry concentre banques, administrations, cliniques et PME en pleine croissance numérique.",
  },
  {
    slug: "kankan",
    name: "Kankan",
    countrySlug: "guinee",
    note: "Grande ville de Haute-Guinée, Kankan est un pôle commercial et agricole où les acteurs locaux cherchent à mieux suivre leurs ventes et leurs stocks.",
  },
  {
    slug: "nouakchott",
    name: "Nouakchott",
    countrySlug: "mauritanie",
    note: "Capitale de la Mauritanie, Nouakchott combine administrations, pêche, banques et commerces : un marché où les outils de gestion deviennent prioritaires.",
  },
  {
    slug: "nouadhibou",
    name: "Nouadhibou",
    countrySlug: "mauritanie",
    note: "Pôle portuaire et minier du nord de la Mauritanie, Nouadhibou abrite des entreprises logistiques et halieutiques à fort volume de transactions.",
  },
  {
    slug: "libreville",
    name: "Libreville",
    countrySlug: "gabon",
    note: "Capitale du Gabon, Libreville rassemble administrations, banques, cliniques et entreprises privées qui modernisent leurs systèmes d'information.",
  },
  {
    slug: "port-gentil",
    name: "Port-Gentil",
    countrySlug: "gabon",
    note: "Capitale économique du Gabon et ville pétrolière, Port-Gentil concentre entreprises industrielles et prestataires qui exigent fiabilité et traçabilité.",
  },
  {
    slug: "kinshasa",
    name: "Kinshasa",
    countrySlug: "rdc",
    note: "Capitale de la RDC et l'une des plus grandes villes d'Afrique, Kinshasa est un marché immense où administrations, banques et PME se numérisent rapidement.",
  },
  {
    slug: "lubumbashi",
    name: "Lubumbashi",
    countrySlug: "rdc",
    note: "Capitale économique du Haut-Katanga, Lubumbashi vit des mines, du transport et du commerce, avec des entreprises qui ont besoin d'outils robustes.",
  },
  {
    slug: "ndjamena",
    name: "N'Djaména",
    countrySlug: "tchad",
    note: "Capitale du Tchad, N'Djaména concentre administrations, projets de développement, banques et commerces en structuration.",
  },
  {
    slug: "moundou",
    name: "Moundou",
    countrySlug: "tchad",
    note: "Deuxième ville du Tchad et capitale du coton, Moundou réunit coopératives et négociants qui gèrent des flux importants au papier.",
  },
  {
    slug: "yaounde",
    name: "Yaoundé",
    countrySlug: "cameroun",
    note: "Capitale politique du Cameroun, Yaoundé abrite les administrations, les sièges d'entreprises et de nombreux établissements de formation.",
  },
  {
    slug: "praia",
    name: "Praia",
    countrySlug: "cap-vert",
    note: "Capitale du Cap-Vert, Praia combine administrations, tourisme et services numériques : un marché exigeant sur la qualité et la fiabilité.",
  },
  {
    slug: "banjul",
    name: "Banjul",
    countrySlug: "gambie",
    note: "Capitale de la Gambie, Banjul et sa région vivent du tourisme, du commerce et de la pêche, avec des entreprises qui digitalisent leur gestion.",
  },
  {
    slug: "bissau",
    name: "Bissau",
    countrySlug: "guinee-bissau",
    note: "Capitale de la Guinée-Bissau, Bissau est un pôle administratif et commercial où les projets de digitalisation se multiplient.",
  },
];

// ---------------------------------------------------------------------------
// Construction des pages
// ---------------------------------------------------------------------------

const countryBySlug = Object.fromEntries(GEO_COUNTRIES.map((c) => [c.slug, c]));
const competenceBySlug = Object.fromEntries(
  GEO_COMPETENCES.map((c) => [c.slug, c])
);
const secteurBySlug = Object.fromEntries(
  GEO_SECTEURS.map((s) => [s.slug, s])
);
const cityBySlug = Object.fromEntries(
  GEO_CITIES.map((c) => [c.slug, c])
);

function fill(template, vars) {
  let s = template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? `{${key}}`);
  // Flexions françaises : « en Sénégal » → « au Sénégal », « du Côte d'Ivoire » → « de Côte d'Ivoire », « de Abidjan » → « d'Abidjan »
  s = s.replace(`en ${vars.country}`, `${vars.prep} ${vars.country}`);
  s = s.replace(`du ${vars.country}`, `${vars.gen} ${vars.country}`);
  s = s.replace(`de ${vars.capital}`, vars.ofCapital);
  return s;
}

function countryVars(country) {
  return {
    country: country.name,
    nameShort: country.nameShort || country.name,
    prep: country.prep,
    gen: country.gen,
    capital: country.capital,
    cities: country.cities,
    currency: country.currency,
    zone: country.zone,
    mobileMoney: country.mobileMoney,
    ofCountry: `${country.gen} ${country.name}`,
    ofCapital: /^[aeiouh]/i.test(country.capital) ? `d'${country.capital}` : `de ${country.capital}`,
  };
}

export function buildGeoPage(countrySlug, competenceSlug) {
  const country = countryBySlug[countrySlug];
  const competence = competenceBySlug[competenceSlug];
  if (!country || !competence) return null;

  const vars = countryVars(country);

  const shortName = country.nameShort || country.name;
  const geoName = `${competence.name} ${country.prep} ${country.name}`;
  const geoNameShort = `${competence.name} ${country.prep} ${shortName}`;
  const path = `/services/${competence.slug}-${country.slug}`;
  const lead = fill(competence.lead, vars);
  // Évite la redondance « Logiciel X : logiciel X : … » en ne gardant que le détail après le premier « : »
  const descBody = competence.desc.includes(":")
    ? competence.desc.slice(competence.desc.indexOf(":") + 1).trim()
    : competence.desc;
  const seoVars = {
    ...vars,
    place: `${country.prep} ${shortName}`,
    intervention: `intervention à ${country.capital}`,
  };
  const description = competence.seoDescription
    ? fill(competence.seoDescription, seoVars)
    : `${geoNameShort} : ${fill(descBody, vars)}. Devis rapide à ${country.capital}.`;

  return {
    path,
    family: "competence",
    country,
    competence,
    geoName,
    h1: geoName,
    eyebrow: `${competence.type} ${country.prep} ${country.name}`,
    title: competence.seoTitle
      ? `${fill(competence.seoTitle, seoVars)}`
      : `${geoNameShort} | Fallcon Tech`,
    description,
    lead,
    quickAnswer: fill(competence.quickAnswer, seoVars),
    features: (competence.features || []).map((f) => fill(f, seoVars)),
    faq: competence.faq.map((item) => ({
      q: fill(item.q, seoVars),
      a: fill(item.a, seoVars),
    })),
    relatedArticle: competence.relatedArticle,
    relatedServices: competence.relatedServices,
    type: competence.type,
    relatedCountries: GEO_COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => ({
      flag: c.flag,
      name: c.name,
      label: c.name,
      to: `/services/${competence.slug}-${c.slug}`,
    })),
  };
}

export function buildSecteurPage(countrySlug, secteurSlug) {
  const country = countryBySlug[countrySlug];
  const secteur = secteurBySlug[secteurSlug];
  if (!country || !secteur) return null;

  const vars = countryVars(country);
  const shortName = country.nameShort || country.name;
  const geoName = `Solutions numériques pour ${secteur.name} ${country.prep} ${shortName}`;
  const path = `/secteurs/${secteur.slug}-${country.slug}`;
  const lead = fill(secteur.lead, vars);
  const descBody = secteur.desc.includes(":")
    ? secteur.desc.slice(secteur.desc.indexOf(":") + 1).trim()
    : secteur.desc;
  const description = `${geoName} : ${fill(descBody, vars)}. Devis rapide à ${country.capital}.`;
  const seoVars = { ...vars, place: `${country.prep} ${shortName}`, intervention: `intervention à ${country.capital}` };
  const competenceLinks = secteur.competenceLinks
    .map((slug) => {
      const comp = competenceBySlug[slug];
      if (!comp) return null;
      return {
        label: `${comp.name} ${country.prep} ${shortName}`,
        to: `/services/${slug}-${country.slug}`,
      };
    })
    .filter(Boolean);

  return {
    path,
    family: "secteur",
    country,
    secteur,
    geoName,
    h1: geoName,
    eyebrow: `${secteur.type} ${country.prep} ${country.name}`,
    title: `${geoName}`,
    description,
    lead,
    quickAnswer: fill(secteur.quickAnswer, seoVars),
    features: (secteur.features || []).map((f) => fill(f, seoVars)),
    faq: secteur.faq.map((item) => ({
      q: fill(item.q, seoVars),
      a: fill(item.a, seoVars),
    })),
    relatedArticle: secteur.relatedArticle,
    relatedServices: competenceLinks,
    type: secteur.type,
    relatedCountries: GEO_COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => ({
      flag: c.flag,
      name: c.name,
      label: c.name,
      to: `/secteurs/${secteur.slug}-${c.slug}`,
    })),
  };
}

export function buildVillePage(citySlug, competenceSlug) {
  const city = cityBySlug[citySlug];
  const competence = competenceBySlug[competenceSlug];
  if (!city || !competence) return null;
  const country = countryBySlug[city.countrySlug];
  if (!country) return null;

  const vars = { ...countryVars(country), capital: city.name };
  vars.ofCapital = /^[aeiouh]/i.test(city.name) ? `d'${city.name}` : `de ${city.name}`;

  const shortName = country.nameShort || country.name;
  const geoName = `${competence.name} à ${city.name}`;
  const path = `/services/${competence.slug}-${city.slug}`;
  const lead = fill(competence.lead, vars);
  const descBody = competence.desc.includes(":")
    ? competence.desc.slice(competence.desc.indexOf(":") + 1).trim()
    : competence.desc;
  const seoVars = { ...vars, place: `à ${city.name}`, intervention: "sur site ou à distance" };
  const description = competence.seoDescription
    ? fill(competence.seoDescription, seoVars)
    : `${geoName} : ${fill(descBody, vars)}. Devis rapide à ${city.name}.`;

  return {
    path,
    family: "ville",
    city,
    country,
    competence,
    geoName,
    h1: geoName,
    eyebrow: `${competence.type} à ${city.name} · ${country.name}`,
    title: competence.seoTitle
      ? `${fill(competence.seoTitle, seoVars)}`
      : `${geoName} | Fallcon Tech`,
    description,
    lead,
    quickAnswer: fill(competence.quickAnswer, seoVars),
    features: (competence.features || []).map((f) => fill(f, seoVars)),
    faq: competence.faq.map((item) => ({
      q: fill(item.q, seoVars),
      a: fill(item.a, seoVars),
    })),
    relatedArticle: competence.relatedArticle,
    relatedServices: [
      {
        label: `${competence.name} ${country.prep} ${shortName}`,
        to: `/services/${competence.slug}-${country.slug}`,
      },
      {
        label: `Cabinet de transformation numérique ${country.prep} ${shortName}`,
        to: `/pays/${country.slug}`,
      },
      ...competence.relatedServices,
    ],
    type: competence.type,
    gridTitle: "Aussi disponible dans d'autres villes",
    contextTitle: `Votre projet à ${city.name}`,
    contextNote: city.note,
    contextRows: [
      { title: "Ville", value: `${city.name} · ${country.name}` },
      { title: "Contexte local", value: `${country.currency} · ${country.zone}` },
      { title: "Paiement mobile", value: country.mobileMoney },
    ],
    heroLocation: `${country.flag} ${city.name}`,
    ctaLoc: `à ${city.name}`,
    areaServed: { "@type": "City", name: city.name },
    relatedCountries: GEO_CITIES.filter((c) => c.slug !== city.slug)
      .map((c) => ({
        flag: countryBySlug[c.countrySlug].flag,
        name: c.name,
        label: c.name,
        to: `/services/${competence.slug}-${c.slug}`,
      }))
      // Aucun lien interne ne doit pointer vers une page exclue (elle répond 301).
      .filter((link) => !GEO_EXCLUDED_PATHS.has(link.to)),
  };
}

export function buildCountryHub(countrySlug) {
  const country = countryBySlug[countrySlug];
  if (!country) return null;

  const vars = countryVars(country);
  const shortName = country.nameShort || country.name;
  const geoName = `Cabinet de transformation numérique ${country.prep} ${shortName}`;
  const path = `/pays/${country.slug}`;
  const lead = `${country.note} Nous concevons des sites web, applications métier, GED, logiciels de gestion et infrastructures sécurisées pour les administrations, cliniques, ONG et entreprises ${vars.ofCountry}.`;
  const description = `${geoName} : sites web, applications métier, GEC et GED, digitalisation administrative, cybersécurité et paiement mobile pour les organisations ${vars.ofCapital} et des grandes villes du pays. Devis rapide.`;

  const faq = [
    {
      q: `Fallcon Tech intervient-il ${country.prep} ${shortName} ?`,
      a: `Oui. Notre équipe, basée à Dakar, travaille à distance ou sur site ${country.prep} ${shortName} pour le cadrage, le déploiement et la formation de vos équipes.`,
    },
    {
      q: `Quels moyens de paiement mobile intégrez-vous ${country.prep} ${shortName} ?`,
      a: `Nous intégrons les opérateurs locaux : ${country.mobileMoney}, avec des confirmations côté serveur et un rapprochement fiable des transactions.`,
    },
    {
      q: "Comment démarrer un projet de transformation numérique ?",
      a: "Par un premier échange pour comprendre vos processus, puis un diagnostic ciblé et une feuille de route budgétée. Nous avançons par étapes validées.",
    },
  ];

  return {
    path,
    family: "pays",
    country,
    geoName,
    h1: geoName,
    eyebrow: `Transformation numérique ${country.prep} ${country.name}`,
    title: `${geoName} | Fallcon Tech`,
    description,
    lead,
    quickAnswer: `Fallcon Tech est un cabinet de transformation numérique ${country.prep} ${shortName}, basé à Dakar : sites web, applications métier, GEC et GED, digitalisation administrative, cybersécurité, paiement mobile (${country.mobileMoney}) et IoT, avec accompagnement à distance et sur site.`,
    features: [],
    faq,
    relatedArticle: { to: "/work", label: "Nos réalisations" },
    relatedServices: [
      { to: "/services", label: "Toutes nos solutions" },
      { to: "/pricing", label: "Formats d'intervention" },
    ],
    type: "Transformation numérique",
    competenceLinks: GEO_COMPETENCES.map((c) => ({
      label: c.name,
      to: `/services/${c.slug}-${country.slug}`,
    })),
    secteurLinks: GEO_SECTEURS.map((s) => ({
      label: `Solutions pour ${s.name}`,
      to: `/secteurs/${s.slug}-${country.slug}`,
    })),
    villeLinks: GEO_CITIES.filter((c) => c.countrySlug === country.slug).map((c) => ({
      label: `Solutions à ${c.name}`,
      to: `/services/logiciel-sur-mesure-${c.slug}`,
    })),
    relatedCountries: GEO_COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => ({
      flag: c.flag,
      name: c.name,
      label: c.name,
      to: `/pays/${c.slug}`,
    })),
  };
}

// Réécritures one-off pilotées par la boucle GSC hebdomadaire : on ne touche pas
// aux templates pour corriger une seule page (sinon les 16 pays changent d'un coup).
// L'override est appliqué après construction ; les champs absents gardent la valeur
// du template. Le H1 et les libellés de maillage ne sont pas modifiés.
export const GEO_TITLE_OVERRIDES = {
  // 21/12/2026 — « materiel reseau gambie » : 31 imp, pos 2,0, 0 clic sur 28 j (22/11→19/12),
  // 2 imp la période précédente. Titre servi à 67 c (sans marque, tronqué) et sans le mot
  // « matériel » tapé. Description alignée sur le matériel + l'installation.
  "/services/reseau-cablage-informatique-gambie": {
    title: "Matériel réseau et câblage en Gambie | Fallcon Tech",
    description:
      "Matériel réseau et câblage informatique en Gambie : baie de brassage, switchs, points d'accès Wi-Fi, séparation des flux et supervision. Devis sous 48 h.",
  },
  // 21/12/2026 — « site web nouakchott » : 38 imp, pos 4,4, 0 clic (page 42 imp, pos 4,3 ;
  // 6 imp la période précédente). Description à 160 c coupée ; le titre ne disait pas le
  // délai de devis que l'on tient ailleurs sur le site.
  "/services/creation-site-web-nouakchott": {
    title: "Création de site web à Nouakchott : devis sous 48 h | Fallcon Tech",
    description:
      "Site web professionnel à Nouakchott : vitrine, catalogue ou plateforme, design mobile, base SEO et boutons WhatsApp. Devis sous 48 h.",
  },
  // 21/12/2026 — « gec guinee » : 13 imp, pos 8,4 ; page 62 imp / 0 clic à pos 7,5 quand la
  // famille GEC convertit (30 clics / 626 imp, 4,8 %, Bénin 8,8 %). Même gabarit que le
  // Bénin, mais le titre plaçait « (gestion électronique du courrier) » avant le pays tapé.
  "/services/gec-courrier-guinee": {
    title: "GEC Guinée : gestion électronique du courrier | Fallcon Tech",
    description:
      "GEC Guinée : registre numérique du courrier, circuit de validation, alertes de délais et archivage. Devis rapide à Conakry.",
  },
  // 14/12/2026 — « agence referencement abidjan » (14 imp, pos 8), « agence seo abidjan »
  // (12 imp, pos 19), « tarif référencement naturel abidjan » (8 imp, pos 8) : 52 imp / 0 clic
  // sur 28 j (15/11→12/12), le titre template ne contenait pas le mot « agence » tapé.
  "/services/seo-referencement-abidjan": {
    title: "Agence SEO Abidjan : référencement sur Google | Fallcon Tech",
    description:
      "Agence SEO à Abidjan : audit, référencement naturel sur Google, optimisation des pages, contenus et suivi des positions. Devis rapide à Abidjan.",
  },
  // 30/11/2026 — « fleet gabon » : 60 imp / 0 clic sur 28 j (01→28/11), servie par cette page
  // (54 imp, pos 8,7) ET par /services/gestion-flotte-libreville (6 imp, pos 9,3). Le titre ne
  // contenait pas le mot tapé par le chercheur (fleet), et les deux pages se disputaient la requête.
  // Ici la page pays porte le terme national ; la page ville garde son intention locale.
  "/services/gestion-flotte-gabon": {
    title: "Logiciel de gestion de flotte (fleet) au Gabon | Fallcon Tech",
    description:
      "Logiciel de gestion de flotte au Gabon (fleet management) : véhicules, conducteurs, missions, carburant, maintenance et suivi GPS. Devis sous 48 h.",
  },
  // 19/10/2026 — requête « meilleur logiciel de gestion d'ecole au senegal » (39 imp, pos 9,0,
  // 0 clic sur 90 j) : le titre décrivait des fonctionnalités alors que la requête demande un choix.
  "/services/gestion-ecole-formation-senegal": {
    title: "Logiciel de gestion d'école au Sénégal : lequel choisir ?",
    description:
      "Inscriptions, scolarité, présences, bulletins : les critères pour choisir un logiciel de gestion d'école au Sénégal. Devis rapide à Dakar.",
  },
  // 19/10/2026 — « infrastructure informatique mauritanie » (pos 1,9), « infrastructure it
  // mauritanie » (pos 3,2), « réseau informatique entreprise mauritanie » (pos 4,8) : aucun de ces
  // mots n'était dans le titre sécurité-seule du 28/09. 161 imp / 0 clic sur 28 j.
  "/services/infrastructure-cybersecurite-mauritanie": {
    title: "Infrastructure informatique et cybersécurité en Mauritanie",
    description:
      "Infrastructure informatique en Mauritanie : audit, serveurs, réseau, cybersécurité et sauvegardes. Devis sous 48 h, intervention à Nouakchott.",
  },
  // 28/10/2026 — même diagnostic que la Mauritanie sur trois autres pages pays : le titre
  // « Sécurité informatique au X » ne contient pas le terme réellement tapé. Mesures 28 j
  // (29/09→26/10) : « infrastructure informatique cameroun » pos 5,0 / « infrastructure it
  // cameroun » pos 4,5 (45 imp, 0 clic) ; « infrastructure it tchad » pos 3,1 / « infrastructure
  // informatique tchad » pos 4,1 (34 imp, 0 clic) ; « infrastructure informatique guinée »
  // pos 2,5 (20 imp, 0 clic). Décision du 19/10 validée sur la Mauritanie, étendue ici.
  "/services/infrastructure-cybersecurite-cameroun": {
    title: "Infrastructure informatique et cybersécurité au Cameroun",
    description:
      "Infrastructure informatique au Cameroun : audit, serveurs, réseau, cybersécurité et sauvegardes. Devis sous 48 h, intervention à Yaoundé.",
  },
  "/services/infrastructure-cybersecurite-tchad": {
    title: "Infrastructure informatique et cybersécurité au Tchad",
    description:
      "Infrastructure informatique au Tchad : audit, serveurs, réseau, cybersécurité et sauvegardes. Devis sous 48 h, intervention à N'Djaména.",
  },
  "/services/infrastructure-cybersecurite-guinee": {
    title: "Infrastructure informatique et cybersécurité en Guinée",
    description:
      "Infrastructure informatique en Guinée : audit, serveurs, réseau, cybersécurité et sauvegardes. Devis sous 48 h, intervention à Conakry.",
  },
  // 23/11/2026 — « partie fne mauritanie » : 25 imp, pos 6,7, 0 clic sur 28 j (23/10→20/11), soit
  // 25 des 30 imp de la page. Le titre ne nommait que la ville (Nouakchott) alors que la requête
  // nomme le pays ; dernier crawl 17/11, donc l'override sera lu au prochain passage.
  "/services/facturation-electronique-nouakchott": {
    title: "Facturation électronique FNE en Mauritanie : conformité DGI",
    description:
      "Mise en conformité FNE à Nouakchott et en Mauritanie : paramétrage, factures certifiées conformes à la DGI, intégration à votre logiciel et archivage. Devis sous 48 h.",
  },
  // 19/10/2026 — « création de site internet à mbour » (pos 4,0) et « agence web professionnelle
  // à mbour » (pos 7,5) tombaient sur un titre qui ne disait ni « site internet » ni « agence web ».
  "/services/creation-site-web-mbour": {
    title: "Agence web à Mbour : création de site internet | Fallcon Tech",
    description:
      "Agence web à Mbour : création de site internet et e-commerce, design mobile, base SEO et boutons WhatsApp. Devis rapide à Mbour.",
  },
  // 07/12/2026 — « fournisseur vidéosurveillance <pays> » : 81 imp / 0 clic sur 28 j (07/11→04/12),
  // servies par ces trois pages pays (Niger 28 imp pos 10,2 / Mauritanie 29 imp pos 13,9 / Tchad
  // 24 imp pos 14,2). Le mot tapé est « fournisseur » ; le titre ne nommait que l'équipement
  // (caméras, badges), donc le snippet répondait « matériel » à une demande de fournisseur.
  // La famille convertit pourtant (16 clics sur 596 imp, 2,7 %) : c'est le libellé, pas l'offre.
  // Descriptions raccourcies sous 155 c pour ne plus être coupées avant « Devis sous 48 h ».
  "/services/videosurveillance-controle-acces-niger": {
    title: "Fournisseur vidéosurveillance et contrôle d'accès au Niger",
    description:
      "Fournisseur et installateur de vidéosurveillance au Niger : caméras IP, enregistrement local, badges et pointage, accès à distance. Devis sous 48 h.",
  },
  "/services/videosurveillance-controle-acces-mauritanie": {
    title: "Fournisseur vidéosurveillance et contrôle d'accès en Mauritanie",
    description:
      "Fournisseur et installateur de vidéosurveillance en Mauritanie : caméras IP, enregistrement local, badges et pointage, accès à distance. Devis sous 48 h.",
  },
  "/services/videosurveillance-controle-acces-tchad": {
    title: "Fournisseur vidéosurveillance et contrôle d'accès au Tchad",
    description:
      "Fournisseur et installateur de vidéosurveillance au Tchad : caméras IP, enregistrement local, badges et pointage, accès à distance. Devis sous 48 h.",
  },
};

// Pages volontairement NON générées (ni sitemap ni pré-rendu) : doublons ville/pays qui
// se cannibalisent sur la même requête. `/services/gec-courrier-cotonou` duplique
// `/services/gec-courrier-benin` (même pays, même gabarit, même description) et n'a jamais
// obtenu un seul clic (59 impressions / 0 clic), quand la page pays concentre les clics
// (« gec benin » : 18 clics, 5,8 % de CTR). Une 301 est déclarée dans vercel.json.
export const GEO_EXCLUDED_PATHS = new Set(["/services/gec-courrier-cotonou"]);

export function getAllGeoPages() {
  const pages = [];
  for (const country of GEO_COUNTRIES) {
    for (const competence of GEO_COMPETENCES) {
      pages.push(buildGeoPage(country.slug, competence.slug));
    }
    for (const secteur of GEO_SECTEURS) {
      pages.push(buildSecteurPage(country.slug, secteur.slug));
    }
    pages.push(buildCountryHub(country.slug));
  }
  for (const city of GEO_CITIES) {
    for (const competence of GEO_COMPETENCES) {
      pages.push(buildVillePage(city.slug, competence.slug));
    }
  }
  return pages
    .filter(Boolean)
    .filter((page) => !GEO_EXCLUDED_PATHS.has(page.path))
    .map((page) => {
      const override = GEO_TITLE_OVERRIDES[page.path];
      return override ? { ...page, ...override } : page;
    });
}

const GEO_PAGES = getAllGeoPages();
const geoPageByPath = new Map(GEO_PAGES.map((p) => [p.path, p]));

export function getGeoPageByPath(path) {
  return geoPageByPath.get(path) || null;
}

// Renvoie un objet compatible avec getSeoForPath pour les outils de build
export function geoSeoForPath(path) {
  const page = getGeoPageByPath(path);
  if (!page) return null;
  return {
    title: page.title,
    description: page.description,
    path,
    canonical: `${GEO_SITE_URL}${path}`,
    ogImage: `${GEO_SITE_URL}/logo.png`,
    robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    type: "website",
    priority: page.family === "pays" ? "0.80" : "0.70",
    changefreq: "monthly",
  };
}

export const GEO_COUNTRY_SLUGS = GEO_COUNTRIES.map((c) => c.slug);
export const GEO_COMPETENCE_SLUGS = GEO_COMPETENCES.map((c) => c.slug);
export const GEO_SECTEUR_SLUGS = GEO_SECTEURS.map((s) => s.slug);
export const GEO_CITY_SLUGS = GEO_CITIES.map((c) => c.slug);
