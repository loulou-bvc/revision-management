/* Ajouts du 07/12/2026 (21h) : onglet Outils (schémas et tableaux classés par importance),
   exercices « compléter le schéma » et « ranger dans le tableau », lexique. */

/* ---------- 2 schémas de plus ---------- */
SCHEMAS.lcag = { t: "Le modèle LCAG (Harvard, 1965)", svg: `<svg viewBox="0 0 360 270" role="img" aria-label="Modèle LCAG : diagnostic externe, diagnostic interne, valeurs des dirigeants, responsabilité sociale, vers le choix stratégique">
  <defs><marker id="al" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="af"/></marker></defs>
  <rect class="bx" x="6" y="6" width="166" height="62" rx="8"/><text x="89" y="26" text-anchor="middle" class="b">Diagnostic externe</text><text x="89" y="42" text-anchor="middle">opportunités, menaces</text><text x="89" y="58" text-anchor="middle">→ facteurs clés de succès</text>
  <rect class="bx" x="188" y="6" width="166" height="62" rx="8"/><text x="271" y="26" text-anchor="middle" class="b">Diagnostic interne</text><text x="271" y="42" text-anchor="middle">forces, faiblesses</text><text x="271" y="58" text-anchor="middle">→ compétences distinctives</text>
  <rect class="bx" x="6" y="98" width="166" height="44" rx="8"/><text x="89" y="118" text-anchor="middle" class="b">Valeurs des dirigeants</text><text x="89" y="134" text-anchor="middle">ce qu’ils veulent faire</text>
  <rect class="bx" x="188" y="98" width="166" height="44" rx="8"/><text x="271" y="118" text-anchor="middle" class="b">Responsabilité sociale</text><text x="271" y="134" text-anchor="middle">attentes de la société</text>
  <rect class="hl" x="90" y="190" width="180" height="40" rx="8"/><text x="180" y="215" text-anchor="middle" class="b">Choix stratégique</text>
  <path class="ln" d="M120 68 L160 188" marker-end="url(#al)"/><path class="ln" d="M240 68 L200 188" marker-end="url(#al)"/>
  <path class="ln" d="M89 142 L130 188" marker-end="url(#al)"/><path class="ln" d="M271 142 L230 188" marker-end="url(#al)"/>
  <text x="180" y="256" text-anchor="middle">Le haut = le SWOT ; le bas = ce que l’entreprise veut et peut faire</text>
</svg>`, how: ["En haut à gauche : diagnostic externe (opportunités, menaces → facteurs clés de succès). En haut à droite : diagnostic interne (forces, faiblesses → compétences distinctives). C’est le SWOT.", "En dessous : les valeurs des dirigeants et la responsabilité sociale de l’entreprise (attentes de la société).", "Les quatre mènent au choix stratégique.", "Le cours note « LCAG, IMPORTANT PARTIEL » sans détailler le schéma : cette version est le modèle classique (complément), à vérifier avec la prof."] };

SCHEMAS.pestel = { t: "Le tableau PESTEL", svg: `<svg viewBox="0 0 360 260" role="img" aria-label="Tableau PESTEL : 6 lignes, colonnes opportunités et menaces">
  <rect class="bx" x="6" y="6" width="348" height="30"/><text x="70" y="26" text-anchor="middle" class="b">Facteur</text>
  <text x="200" y="26" text-anchor="middle" class="a">Opportunités</text><text x="300" y="26" text-anchor="middle" class="a">Menaces</text>
  <path class="ln" d="M6 36 H354 M6 72 H354 M6 108 H354 M6 144 H354 M6 180 H354 M6 216 H354 M6 252 H354 M6 6 V252 M354 6 V252 M140 6 V252 M250 6 V252"/>
  <text x="20" y="59" class="a">P</text><text x="38" y="59">Politique</text>
  <text x="20" y="95" class="a">E</text><text x="38" y="95">Économique</text>
  <text x="20" y="131" class="a">S</text><text x="38" y="131">Socio-culturel</text>
  <text x="20" y="167" class="a">T</text><text x="38" y="167">Technologique</text>
  <text x="20" y="203" class="a">E</text><text x="38" y="203">Écologique</text>
  <text x="20" y="239" class="a">L</text><text x="38" y="239">Légal</text>
</svg>`, how: ["Un tableau : 6 lignes (Politique, Économique, Socio-culturel, Technologique, Écologique, Légal) et 2 colonnes (opportunités, menaces).", "Chaque case : un fait tiré du texte, extérieur à l’entreprise.", "Termine par une phrase de conclusion (environnement plutôt favorable ? menace principale ?)."] };

/* Les mots à cacher dans chaque schéma pour l’exercice « compléter » (texte exact de l’étiquette) */
const BLANKS = {
  pestel: ["Politique", "Économique", "Socio-culturel", "Technologique", "Écologique", "Légal", "Opportunités", "Menaces"],
  lcag: ["Diagnostic externe", "Diagnostic interne", "Valeurs des dirigeants", "Responsabilité sociale", "Choix stratégique", "→ facteurs clés de succès", "→ compétences distinctives"],
  swot: ["Forces", "Faiblesses", "Opportunités", "Menaces", "Interne", "Externe"],
  ansoff: ["Stratégiques", "De pilotage (tactiques)", "Opérationnelles", "LT · plan", "MT · missions · cadres", "CT · objectifs · terrain"],
  triangle: ["Objectif", "Résultats", "Moyens mobilisés", "Efficacité", "Pertinence", "Efficience"],
  rse: ["Économique", "Sociale", "Sociétale", "RSE"],
  dd: ["SOCIÉTÉ", "ÉCONOMIE", "ENVIRONNEMENT", "Équitable", "Vivable", "Viable", "DURABLE"],
  pp: ["INTERNES", "EXTERNES", "Actionnaires : I et E"],
  demarche: ["Finalité (mission)", "1. Diagnostic (SWOT)", "2. Choix stratégique", "3. Objectifs puis mise en œuvre", "4. Contrôle, mesures correctives"],
  porter: ["nouveaux entrants", "produits de substitution", "fournisseurs", "clients"],
  pdca: ["Plan", "Do", "Check", "Act", "norme"],
  ishikawa: ["Main-d’œuvre", "Méthodes", "Matériel", "Matières", "Milieu", "Effet"],
  taylor: ["Taylor : l’OST", "Ford : travail à la chaîne", "Fin 60, années 70-80 : remise en cause", "Toyotisme (Ohno, 1962)", "Aujourd’hui : organisation par projet"],
  va: ["= Valeur ajoutée", "État", "Salariés", "Banques", "Actionnaires", "Entreprise"],
};

/* ---------- Tableaux à remplir : ranger chaque élément dans sa case ---------- */
const SORTS = {
  swot: { t: "SWOT", th: "strat", ask: "Dans quelle case du SWOT ?", cats: ["Force", "Faiblesse", "Opportunité", "Menace"], it: [
    ["Patagonia : forte image de marque", 0], ["Patagonia : engagement environnemental unique", 0], ["Patagonia : communauté de clients fidèle et engagée", 0],
    ["Patagonia : innovation durable, brevets textiles", 0], ["Patagonia : entreprise libérée", 0],
    ["Patagonia : prix élevés", 1], ["Patagonia : dépendance à des matières premières spécifiques", 1], ["Patagonia : gamme de produits limitée", 1], ["Patagonia : dépendance à l’économie occidentale", 1],
    ["Patagonia : prise de conscience écologique des consommateurs", 2], ["Patagonia : clients prêts à payer plus pour un produit engagé", 2], ["Patagonia : lois plus strictes sur la durabilité du textile", 2],
    ["Patagonia : hausse du coût de l’énergie", 3], ["Patagonia : concurrence accrue (océan rouge)", 3], ["Patagonia : contrefaçon", 3],
    ["Parrot : savoir-faire en stabilisation d’image et R&D", 0], ["Parrot : résultat négatif de −14 M€", 1],
    ["Parrot : appel à projets américain pour remplacer les drones chinois", 2], ["Parrot : domination du concurrent DJI", 3],
  ]},
  ppie: { t: "Parties prenantes : internes ou externes", th: "pp", ask: "Cette partie prenante est…", cats: ["Interne", "Externe", "Interne et externe"], it: [
    ["Salariés", 0], ["Dirigeants, conseil d’administration", 0], ["Syndicats", 0], ["Actionnaires", 2], ["Clients", 1], ["Fournisseurs, sous-traitants", 1],
    ["Banques", 1], ["État, collectivités locales", 1], ["Riverains", 1], ["Médias", 1], ["ONG", 1], ["Concurrents", 1],
  ]},
  ppprim: { t: "Parties prenantes : primaires ou secondaires", th: "pp", ask: "Cette partie prenante est…", cats: ["Primaire (lien direct, formalisé)", "Secondaire (agit par la pression)"], it: [
    ["Salariés", 0], ["Clients", 0], ["Actionnaires, associés", 0], ["Prêteurs (banques)", 0], ["Fournisseurs", 0], ["État", 0],
    ["Médias", 1], ["ONG", 1], ["Riverains", 1], ["Associations de défense de l’environnement", 1],
  ]},
  ppatt: { t: "Tableau des parties prenantes : les attentes", th: "pp", ask: "Qui attend cela de l’entreprise ?", cats: ["Salariés", "Actionnaires", "Clients", "Banques", "État", "Riverains"], it: [
    ["Une bonne rémunération et des promotions", 0], ["De bonnes conditions de travail", 0], ["Percevoir des dividendes", 1], ["Maintenir la valeur de l’action", 1],
    ["Satisfaction, prix compétitif, qualité", 2], ["Rentabilité et solvabilité de l’entreprise", 3], ["Impôts, fiscalité, TVA", 4], ["Le bien-vivre ensemble", 4], ["Défendre leur cadre de vie", 5],
  ]},
  porter: { t: "5 forces de Porter", th: "strat", ask: "Quelle force de Porter ?", cats: ["Rivalité entre concurrents", "Nouveaux entrants", "Produits de substitution", "Pouvoir des clients", "Pouvoir des fournisseurs"], it: [
    ["Desserts lactés : Danone et Nestlé se battent pour les mêmes rayons", 0], ["Desserts lactés : une nouvelle marque de yaourts arrive sur le marché", 1],
    ["Desserts lactés : les consommateurs remplacent les yaourts par des compotes", 2], ["Desserts lactés : la grande distribution impose ses prix aux fabricants", 3],
    ["Desserts lactés : les producteurs de lait augmentent leurs prix", 4], ["Parrot : DJI domine le marché des drones", 0],
    ["Parrot : l’armée américaine, gros client, impose ses exigences", 3], ["Parrot : de nouvelles start-up lancent leurs drones", 1],
  ]},
  schump: { t: "5 innovations de Schumpeter", th: "strat", ask: "Quel type d’innovation ?", cats: ["Produit", "Procédé de production", "Mode de production", "Matière première", "Débouchés"], it: [
    ["Patagonia : vêtements en tissus recyclés", 3], ["Patagonia : crèche et horaires libres pour les salariés", 2], ["Le toyotisme", 2], ["La robotique dans les usines", 1],
    ["L’uranium enrichi", 3], ["Vendre sur Internet (e-commerce)", 4], ["Parrot : l’AR.Drone pilotable par smartphone", 0], ["Parrot : vendre ses drones aux agriculteurs et aux militaires", 4],
    ["Parrot : stabilisation de l’image par logiciel", 1],
  ]},
  ansoff: { t: "Pyramide d’Ansoff : niveau de décision", th: "perf", ask: "Quel niveau de décision ?", cats: ["Stratégique (LT)", "Pilotage (MT)", "Opérationnelle (CT)"], it: [
    ["Parrot abandonne les drones de loisir pour le militaire", 0], ["La famille Chouinard cède Patagonia à un trust", 0], ["S’implanter sur un nouveau continent", 0],
    ["Répartir le budget annuel entre les services", 1], ["Organiser le planning de l’équipe pour le trimestre", 1], ["Fixer les objectifs de vente de chaque magasin", 1],
    ["Traiter la commande d’un client aujourd’hui", 2], ["Remplacer une pièce défectueuse sur la chaîne", 2], ["Recruter un intérimaire pour la semaine", 2],
  ]},
  perf: { t: "Efficacité, efficience, pertinence", th: "perf", ask: "Quelle notion ?", cats: ["Efficacité", "Efficience", "Pertinence"], it: [
    ["L’objectif de 1 000 ventes est atteint", 0], ["Mener une action à son terme", 0], ["Comparer les résultats aux objectifs", 0],
    ["Le même résultat avec deux fois moins de budget", 1], ["Comparer les résultats aux moyens", 1], ["Le coût le plus optimal", 1],
    ["Les moyens choisis sont adaptés au problème", 2], ["Comparer les objectifs aux moyens", 2],
  ]},
  rse: { t: "Les 3 finalités (RSE)", th: "rse", ask: "Quelle finalité ?", cats: ["Économique", "Sociale", "Sociétale"], it: [
    ["Faire du profit", 0], ["Assurer la pérennité", 0], ["Satisfaire les clients", 0], ["Crèche et horaires libres pour les salariés", 1], ["Formation et bonnes conditions de travail", 1],
    ["Un faible turnover", 1], ["Lutter contre le gaspillage alimentaire", 2], ["Reverser 1 % du CA à des ONG", 2], ["Réduire la pollution de l’usine", 2],
  ]},
  fordtoy: { t: "Fordisme ou toyotisme", th: "prod", ask: "Fordisme ou toyotisme ?", cats: ["Fordisme", "Toyotisme"], it: [
    ["Stocks et délais importants", 0], ["Information hiérarchisée, centralisée", 0], ["Fort taux d’encadrement (contrôle)", 0], ["Ouvriers très spécialisés", 0], ["Standardisation : la Ford T noire", 0], ["« Five dollars a day »", 0],
    ["Juste à temps, flux tendus", 1], ["Kanban : l’information circule entre équipes", 1], ["Autonomie des équipes : zéro défaut", 1], ["Polyvalence des salariés : zéro panne", 1], ["Kaizen : amélioration continue", 1],
  ]},
  ocean: { t: "Océan rouge ou océan bleu", th: "strat", ask: "Océan rouge ou bleu ?", cats: ["Océan rouge", "Océan bleu"], it: [
    ["Agir dans un espace existant", 0], ["Battre la concurrence, être leader", 0], ["Exploiter la demande existante", 0], ["Différenciation OU domination par les coûts", 0],
    ["Créer un espace stratégique nouveau", 1], ["Rendre la concurrence hors jeu", 1], ["Créer et capter une nouvelle demande", 1], ["Différenciation ET domination par les coûts (GoPro)", 1],
  ]},
  entman: { t: "Entrepreneur ou manager", th: "diriger", ask: "Entrepreneur ou manager ?", cats: ["Entrepreneur", "Manager"], it: [
    ["Crée l’entreprise", 0], ["Engage ses biens personnels", 0], ["Prise de risque importante", 0], ["Goût du risque, décisions rapides", 0], ["Bill Gates, Richard Branson", 0],
    ["Gère et optimise les ressources", 1], ["Sous la tutelle des actionnaires", 1], ["« Protégé » car salarié", 1], ["Cadre dirigeant salarié", 1],
  ]},
  likert: { t: "Styles de commandement (Likert)", th: "diriger", ask: "Quel style de Likert ?", cats: ["Autoritaire exploiteur", "Autoritaire paternaliste", "Consultatif", "Participatif"], it: [
    ["Motivation par la crainte et les menaces", 0], ["Aucune participation des salariés", 0], ["Confiance des salariés envers le manager", 1], ["Les salariés peuvent faire des suggestions", 1],
    ["Les salariés sont consultés", 2], ["Début de confiance du manager envers les salariés", 2], ["Confiance mutuelle totale", 3], ["Implication des salariés dans les décisions", 3],
  ]},
  centdel: { t: "Centraliser ou déléguer", th: "diriger", ask: "Centraliser ou déléguer ?", cats: ["Centraliser", "Déléguer"], it: [
    ["Avantage : maîtrise, clarté, cohérence", 0], ["Inconvénient : lourdeur et dépendance", 0], ["Inconvénient : éloignement, problèmes de communication", 0],
    ["Avantage : décideurs proches du terrain, rapidité", 1], ["Avantage : motivation et implication", 1], ["Inconvénient : il faut fixer des objectifs (DPO) et contrôler", 1],
  ]},
  contraintes: { t: "Contraintes du marché", th: "entreprise", ask: "Quelle contrainte du marché ?", cats: ["Externalité", "Bien public", "Asymétrie d’information", "Pouvoir de marché"], it: [
    ["La pollution d’une usine", 0], ["Le bruit d’un aéroport pour les riverains", 0], ["L’éclairage public", 1], ["La défense nationale", 1],
    ["Le garagiste connaît mieux la panne que son client", 2], ["Un vendeur de voitures d’occasion cache un défaut", 2], ["Les GAFAM fixent leurs prix", 3], ["Un seul fournisseur sur le marché (monopole)", 3],
  ]},
};

/* ---------- Les outils, classés ---------- */
const STATUS = {
  partiel: { t: "Annoncé au partiel", d: "Dit par la prof ou noté « partiel » dans le cours" },
  probable: { t: "Peut tomber", d: "Appliqué sur un cas en TD : on peut te le demander sur le texte du partiel" },
  connaitre: { t: "À connaître", d: "Notion de cours : question de cours ou justification possible" },
  culture: { t: "Pour comprendre", d: "Vu en cours, peu de chances d’être demandé" },
};
const TYPES = { remplir: "Tableau à remplir avec le texte", dessiner: "Schéma à savoir refaire", connaitre: "Tableau à connaître" };
const TOOLS = [
  { id: "fiche", t: "Fiche d’identité (9 rubriques)", st: "partiel", ty: "remplir", why: "1ʳᵉ question du partiel, sur le texte donné.", sess: "rub", chap: "fiche" },
  { id: "pestel", t: "PESTEL", st: "partiel", ty: "remplir", why: "Noté « ATTENTION PARTIEL » au CM3 : tableau opportunités / menaces sur le cas.", schema: "pestel", sess: "pf", chap: "pestel" },
  { id: "lcag", t: "Modèle LCAG", st: "partiel", ty: "dessiner", why: "Noté « IMPORTANT PARTIEL » au CM3. Le schéma détaillé n’est pas dans les notes : version classique.", schema: "lcag", chap: "strat" },
  { id: "swot", t: "Matrice SWOT (FFOM)", st: "probable", ty: "remplir", why: "Faite sur Patagonia au TD4 ; prolonge naturellement le PESTEL.", schema: "swot", sort: "swot", chap: "strat" },
  { id: "pp", t: "Tableau des parties prenantes", st: "probable", ty: "remplir", why: "Fait sur ArcelorMittal au TD3 ; c’est aussi une rubrique de la fiche.", schema: "pp", sort: ["ppie", "ppatt", "ppprim"], chap: "pp" },
  { id: "porter", t: "5 forces de Porter", st: "probable", ty: "dessiner", why: "Schéma du CM3 (desserts lactés), outil du diagnostic externe.", schema: "porter", sort: "porter", chap: "strat" },
  { id: "schump", t: "5 innovations de Schumpeter", st: "probable", ty: "remplir", why: "Demandé sur Patagonia au TD4 (« quelles sont leurs innovations ? »).", sort: "schump", chap: "strat" },
  { id: "demarche", t: "Démarche stratégique", st: "connaitre", ty: "dessiner", why: "Fil du CM3 : finalité, diagnostic, choix, objectifs, contrôle.", schema: "demarche", chap: "strat" },
  { id: "ansoff", t: "Pyramide d’Ansoff", st: "connaitre", ty: "dessiner", why: "Vue au CM2 et au CM3, dans les vrai/faux du TD2.", schema: "ansoff", sort: "ansoff", chap: "perf" },
  { id: "triangle", t: "Triangle de la performance", st: "connaitre", ty: "dessiner", why: "Schéma du CM2 ; piège classique efficacité / efficience au TD2.", schema: "triangle", sort: "perf", chap: "perf" },
  { id: "rse", t: "Les 3 finalités (RSE)", st: "connaitre", ty: "dessiner", why: "Rubrique « finalités » de la fiche : il en faut toujours 3.", schema: "rse", sort: "rse", chap: "rse" },
  { id: "dd", t: "Développement durable", st: "connaitre", ty: "dessiner", why: "Schéma du CM2 (équitable, vivable, viable).", schema: "dd", chap: "rse" },
  { id: "va", t: "Partage de la valeur ajoutée", st: "connaitre", ty: "dessiner", why: "CM1, et l’ordre de partage est dans les vrai/faux du TD1.", schema: "va", chap: "entreprise" },
  { id: "contraintes", t: "Contraintes du marché", st: "connaitre", ty: "connaitre", why: "CM1 : externalités, biens publics, asymétrie, pouvoir de marché.", sort: "contraintes", chap: "entreprise" },
  { id: "fordtoy", t: "Fordisme / toyotisme (5 zéros)", st: "connaitre", ty: "connaitre", why: "Tableau du CM4, au cœur du TD5.", schema: "taylor", sort: "fordtoy", chap: "prod" },
  { id: "pdca", t: "Roue de Deming (PDCA)", st: "connaitre", ty: "dessiner", why: "CM4 : amélioration continue, Kaizen.", schema: "pdca", chap: "prod" },
  { id: "ocean", t: "Océan rouge / océan bleu", st: "connaitre", ty: "connaitre", why: "Tableau du CM3.", sort: "ocean", chap: "strat" },
  { id: "entman", t: "Entrepreneur / manager", st: "connaitre", ty: "connaitre", why: "Tableau du point de cours du TD4.", sort: "entman", chap: "diriger" },
  { id: "likert", t: "Styles de Likert", st: "connaitre", ty: "connaitre", why: "Tableau du CM3 (4 styles).", sort: "likert", chap: "diriger" },
  { id: "centdel", t: "Centraliser / déléguer", st: "culture", ty: "connaitre", why: "Tableau de fin de CM3, peu probable au partiel.", sort: "centdel", chap: "diriger" },
  { id: "ishikawa", t: "Diagramme d’Ishikawa", st: "culture", ty: "dessiner", why: "Cité au CM4 sans détail.", schema: "ishikawa", chap: "prod" },
];

/* le chapitre Schémas reçoit LCAG et PESTEL en tête */
CHAPS.find(c => c.id === "schemas").sec.unshift(
  ...["lcag", "pestel"].map(k => ({ h: SCHEMAS[k].t, b: [["svg", k], ["ol", SCHEMAS[k].how]] })));
CHAPS.find(c => c.id === "strat").sec.find(x => x.h.startsWith("Le modèle LCAG")).b.push(["svg", "lcag"]);
QUEST.push({ th: "schemas", q: "Refais de mémoire : " + SCHEMAS.lcag.t, r: SCHEMAS.lcag.how.join(" "), s: "lcag" });

/* ---------- Définitions en plus pour le lexique ---------- */
CARDS.push(
  { th: "perf", f: "Compétitivité prix", b: "Attirer les clients grâce à son prix." },
  { th: "perf", f: "Turnover", b: "Rotation du personnel : départs et remplacements. Faible turnover = performance humaine." },
  { th: "perf", f: "Tableau de bord", b: "Outil d’évaluation de la performance (ex. Excel, diagramme de Gantt)." },
  { th: "rse", f: "Entreprise à impact", b: "Entreprise rentable qui place des objectifs sociaux ou climatiques au cœur de son modèle (ex. Phenix)." },
  { th: "pp", f: "Contre-pouvoir", b: "Partie prenante qui s’oppose à l’entreprise et pèse sur ses décisions (syndicats, ONG, médias)." },
  { th: "strat", f: "Diagnostic stratégique", b: "1ʳᵉ étape de la démarche : SWOT, synthèse interne (forces, faiblesses) et externe (opportunités, menaces)." },
  { th: "strat", f: "Avantage concurrentiel", b: "Ce qui distingue l’entreprise de ses concurrents ; vient de la combinaison unique de ses ressources et compétences." },
  { th: "strat", f: "Compétences", b: "Capacité à utiliser et combiner efficacement ses ressources." },
  { th: "strat", f: "Destruction créatrice", b: "Schumpeter : l’innovation détruit des activités anciennes et en crée de nouvelles (emplois)." },
  { th: "strat", f: "Océan rouge", b: "Marché existant où l’on se bat contre la concurrence pour la demande existante." },
  { th: "diriger", f: "Entrepreneur", b: "Investit ses moyens dans un projet économique pour faire du profit ; prend des risques." },
  { th: "diriger", f: "Manager", b: "Cadre dirigeant salarié qui optimise les ressources et assure la pérennité." },
  { th: "diriger", f: "Entreprise libérée", b: "Chaque collaborateur prend des initiatives au lieu de suivre des directives hiérarchiques." },
  { th: "diriger", f: "DPO / DPPO", b: "Direction par objectifs / direction participative par objectifs : contrepartie de la délégation." },
  { th: "prod", f: "Production en série", b: "Grande série : anticipe la demande, standardise, économies d’échelle." },
);

/* Indices à masquer pendant l'exercice « compléter » (sinon la réponse est donnée) */
const BLANKHIDE = { swot: ["Strengths", "Weaknesses", "Opportunities", "Threats"], pestel: ["P", "E", "S", "T", "L"] };
