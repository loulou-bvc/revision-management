/* Ajouts du 07/12/2026 (soir) : drive de cours partagé par un camarade (Hoan Long Pham).
   CM1 « Qu'est-ce qu'une entreprise ? », TD1 Parrot, texte du TD5 (Le Monde, 30/10/2025),
   schéma du développement durable (CM2). */

SCHEMAS.dd = { t: "Le développement durable (CM2)", svg: `<svg viewBox="0 0 360 250" role="img" aria-label="Trois cercles : société, économie, environnement ; équitable, vivable, viable ; durable au centre">
  <circle class="bx o" cx="138" cy="90" r="80"/><circle class="bx o" cx="222" cy="90" r="80"/><circle class="bx o" cx="180" cy="160" r="80"/>
  <text x="100" y="62" text-anchor="middle" class="b">SOCIÉTÉ</text><text x="100" y="78" text-anchor="middle">équité</text>
  <text x="260" y="62" text-anchor="middle" class="b">ÉCONOMIE</text><text x="260" y="78" text-anchor="middle">richesses</text>
  <text x="180" y="208" text-anchor="middle" class="b">ENVIRONNEMENT</text><text x="180" y="224" text-anchor="middle">ressources</text>
  <text x="180" y="66" text-anchor="middle" class="a">Équitable</text>
  <text x="124" y="150" text-anchor="middle" class="a">Vivable</text>
  <text x="236" y="150" text-anchor="middle" class="a">Viable</text>
  <text x="180" y="122" text-anchor="middle" class="b">DURABLE</text>
</svg>`, how: ["Trois cercles : société, économie, environnement.", "Société ∩ économie : équitable. Société ∩ environnement : vivable. Économie ∩ environnement : viable.", "Au centre : durable.", "Définition : répondre aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs."] };

SCHEMAS.va = { t: "Le partage de la valeur ajoutée (CM1)", svg: `<svg viewBox="-12 0 384 250" role="img" aria-label="Valeur de la production moins consommations intermédiaires égale valeur ajoutée, partagée entre État, salariés, banques, actionnaires, entreprise">
  <defs><marker id="av" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="af"/></marker></defs>
  <rect class="bx" x="10" y="8" width="340" height="30" rx="8"/><text x="180" y="28" text-anchor="middle" class="b">Valeur de la production − consommations intermédiaires</text>
  <rect class="hl" x="110" y="58" width="140" height="30" rx="8"/><text x="180" y="78" text-anchor="middle" class="b">= Valeur ajoutée</text>
  <path class="ln" d="M180 38 V56" marker-end="url(#av)"/>
  <path class="ln" d="M180 88 V104 M26 104 H334 M26 104 V120 M103 104 V120 M180 104 V120 M257 104 V120 M334 104 V120"/>
  <text x="26" y="138" text-anchor="middle" class="a">1</text><text x="26" y="156" text-anchor="middle" class="b">État</text><text x="26" y="172" text-anchor="middle">impôts,</text><text x="26" y="186" text-anchor="middle">charges</text>
  <text x="103" y="138" text-anchor="middle" class="a">2</text><text x="103" y="156" text-anchor="middle" class="b">Salariés</text><text x="103" y="172" text-anchor="middle">salaires</text>
  <text x="180" y="138" text-anchor="middle" class="a">3</text><text x="180" y="156" text-anchor="middle" class="b">Banques</text><text x="180" y="172" text-anchor="middle">intérêts</text>
  <text x="257" y="138" text-anchor="middle" class="a">4</text><text x="257" y="156" text-anchor="middle" class="b">Actionnaires</text><text x="257" y="172" text-anchor="middle">dividendes</text>
  <text x="334" y="138" text-anchor="middle" class="a">5</text><text x="334" y="156" text-anchor="middle" class="b">Entreprise</text><text x="334" y="172" text-anchor="middle">autofinan-</text><text x="334" y="186" text-anchor="middle">cement</text>
  <text x="180" y="226" text-anchor="middle">Les banques ne sont PAS les premières servies (TD1).</text>
</svg>`, how: ["En haut : valeur de la production − consommations intermédiaires = valeur ajoutée.", "La VA est partagée, dans cet ordre : 1. État (impôts, charges sociales), 2. salariés, 3. banques (intérêts), 4. actionnaires (dividendes), 5. entreprise (autofinancement)."] };

THEMES.splice(THEMES.findIndex(t => t.id === "perf"), 0,
  { id: "entreprise", t: "Qu’est-ce qu’une entreprise ?", s: "CM1 et TD1 Parrot" });

/* le chapitre Schémas a été construit dans data2.js : on y ajoute les 2 nouveaux */
CHAPS.find(c => c.id === "schemas").sec.push(
  ...["dd", "va"].map(k => ({ h: SCHEMAS[k].t, b: [["svg", k], ["ol", SCHEMAS[k].how]] })));

CHAPS.splice(CHAPS.findIndex(c => c.id === "perf"), 0,
{ id: "entreprise", t: "Qu’est-ce qu’une entreprise ?", s: "CM1 et TD1 (Parrot)", sec: [
  { h: "L’entreprise dans son environnement", b: [
    ["p", "Une organisation n’existe pas dans le vide : elle achète, vend, embauche, investit et subit la concurrence et la conjoncture. Objectif du chapitre : comprendre les contraintes économiques qui pèsent sur les décisions des managers."],
    ["def", "Entreprise", "centre de décision économique autonome disposant de ressources (humaines, matérielles, incorporelles et financières) qu’elle gère pour produire et vendre de manière rentable des biens et des services."],
  ]},
  { h: "Le marché", b: [
    ["def", "Marché", "lieu de rencontre de l’offre (O) et de la demande (D)."],
    ["li", [
      "Demande : quantité que les acheteurs sont prêts à acquérir.",
      "Offre : quantité que les vendeurs sont prêts à vendre. L’offre croît avec le prix.",
      "Prix d’équilibre : celui qui égalise offre et demande.",
      "Si O > D : invendus. Si D > O : pénurie.",
    ]],
    ["p", "Les ressources sont rares (temps, capital, compétences, matières premières) : chaque choix a un coût d’opportunité."],
    ["p", "Coût d’opportunité : ce à quoi on renonce en choisissant une option plutôt que la meilleure autre.", "complément"],
    ["def", "4 marchés en amont", "marché du travail, marché des biens et services, marché des équipements productifs, marché des capitaux. Et 1 marché en aval : celui où elle vend ses produits."],
  ]},
  { h: "Produire : facteurs et coûts", b: [
    ["tab", ["Facteur", "Contenu"], [
      ["Facteur travail", "Les hommes et leurs compétences (les 3S : savoir, savoir-faire, savoir-être)"],
      ["Facteur capital", "Matières premières, brevets de fabrication, produits semi-finis, équipement productif, énergie"],
    ]],
    ["p", "Ces deux facteurs représentent des coûts. Coût de production = coût du capital circulant ou des consommations intermédiaires (matières premières, électricité…) + coût du facteur travail (salaires, charges sociales) + coût d’utilisation du capital fixe (usure, entretien des machines)."],
  ]},
  { h: "La valeur ajoutée et son partage", b: [
    ["def", "Valeur ajoutée", "valeur de la production − valeur des consommations intermédiaires."],
    ["ol", [
      "État : impôts, charges sociales.",
      "Salariés : salaires.",
      "Banques : intérêts versés.",
      "Propriétaires : actionnaires, dividendes.",
      "Entreprise : autofinancement.",
    ]],
    ["exam", "Ordre à connaître : « les banques sont les premières servies » est FAUX (TD1)."],
    ["svg", "va"],
  ]},
  { h: "Les contraintes du marché", b: [
    ["def", "Externalités", "conséquences négatives qui s’imposent à tous et représentent un coût social réel (ex. la pollution)."],
    ["def", "Biens publics", "produits ou services non rivaux et utiles à la société (ex. l’éclairage public) : personne n’a intérêt à payer seul."],
    ["def", "Asymétrie d’information", "tous n’ont pas accès à la même information : une partie forte (souvent le professionnel) et une partie faible. On s’en protège par des avis, garanties, certifications, audits. Elle n’est PAS favorable au marché."],
    ["def", "Pouvoir de marché", "monopole ou oligopole (peu de vendeurs, beaucoup d’acheteurs) : ils fixent des prix au-dessus de l’équilibre concurrentiel (ex. les GAFAM)."],
  ]},
  { h: "Cas Parrot (TD1)", b: [
    ["p", "Parrot, créée en 1994 à Paris par Henri Seydoux et Jean-Pierre Talvard : reconnaissance vocale, kits mains libres Bluetooth, puis drones (AR.Drone en 2010). En 2021, abandon du drone de loisir pour le militaire (Anafi USA) et les professionnels (Anafi AI)."],
    ["tab", ["Question", "Réponse du TD"], [
      ["Ses marchés pour vendre", "Grand public : kits mains libres, drones de loisir. Professionnels : agriculture, bâtiment, architecture, télécoms, énergie, militaire."],
      ["Ses opportunités", "Agriculture, armement, cinéma, transport ; marché des drones en forte croissance ; appel à projets des États-Unis pour réduire la dépendance aux drones chinois."],
      ["Facteur capital", "Financier ; matériel (matières premières, machines, locaux) ; immatériel (R&D, innovation, brevets, logiciels, réputation)."],
      ["Facteur travail", "Les ressources humaines (395 personnes) et leurs compétences : savoir, savoir-faire, savoir-être."],
      ["Ses contraintes", "Résultat négatif (−14 M€) : pas de dividendes, capitaux propres touchés, image financière dégradée. Concurrence (DJI), sanction de l’AMF (950 000 €) pour présentation comptable fausse."],
      ["Comment l’interpréter", "Parfois normal (investissements, lancement) ; sinon problème structurel ou conjoncturel : coûts trop élevés, baisse des ventes, charges exceptionnelles, amende."],
    ]],
  ]},
]});

/* Cas Parrot pour la fiche d'identité et le PESTEL */
CASES.push({ id: "parrot", nom: "Parrot", src: "TD1 : présentation Parrot 2025",
  texte: "Parrot naît en 1994 à Paris, fondée par Henri Seydoux (toujours PDG) et Jean-Pierre Talvard. D’abord spécialisée dans la reconnaissance vocale puis le Bluetooth (kit mains libres, Minikit Neo en 2005), elle lance en 2010 l’AR.Drone, pilotable par smartphone, puis des drones de loisir (Mambo, Bebop, Anafi). Elle se tourne vers les professionnels : agriculture, bâtiment, architecture, télécoms, énergie (Parrot Air Support, 2016), avec des acquisitions (senseFly, Airnov, Micasense…). En 2021 elle abandonne le drone de loisir pour le militaire (Anafi USA, appel à projets des États-Unis pour réduire leur dépendance aux drones chinois de DJI) et les industriels (Anafi AI : 4G, 4K, détection d’obstacles, photogrammétrie). Introduite en Bourse en 2006. En 2024, l’AMF réclame 950 000 € de sanction contre ses dirigeants pour présentation comptable fausse. Chiffres : 395 personnes en 2025, siège social à Paris, champ d’action mondial, chiffre d’affaires d’environ 80 M€ (dont 48,1 M€ pour les microdrones professionnels), résultat de −14 M€. Le marché des drones est stratégique et en forte croissance, avec une adoption massive dans les usages professionnels (agriculture, construction, logistique), de nouvelles technologies et une réglementation qui évolue.",
  r: [
    "Organisation privée à but lucratif (entreprise privée). Parrot, créée en 1994 à Paris par Henri Seydoux et Jean-Pierre Talvard ; PDG : Henri Seydoux.",
    "Économique : vendre ses drones et redevenir rentable (résultat de −14 M€). Sociale : peu d’informations (compétences des salariés, R&D). Sociétale : drones utiles à l’agriculture, au bâtiment, à la sécurité ; éthique mise en cause par la sanction de l’AMF.",
    "Conception et vente de biens (drones professionnels et militaires, autrefois drones de loisir et kits Bluetooth) et de services (Parrot Air Support). Secteur de l’électronique et des drones. But lucratif.",
    "Internes : salariés, dirigeants (H. Seydoux), actionnaires (société cotée). Externes : clients professionnels (agriculture, bâtiment, énergie) et militaires (armée américaine), concurrents (DJI, Delair), sociétés rachetées (senseFly…), État et AMF.",
    "Non donné. Cotée en Bourse depuis 2006, donc société anonyme (SA) très probablement.",
    "Humaines : 395 personnes. Financières : environ 80 M€ de CA, résultat de −14 M€, cotation en Bourse. Matérielles : locaux, machines, matières premières. Immatérielles : R&D, brevets, logiciels, savoir-faire en stabilisation, réputation.",
    "Mondial (international).",
    "395 salariés : ETI (250 à 2 000 selon le barème du cours).",
    "Française (siège social à Paris).",
  ]});
PFACT.push(
  ["parrot", "Les États-Unis lancent un appel à projets pour réduire leur dépendance aux drones chinois", 0, true],
  ["parrot", "Le marché des drones est en forte croissance", 1, true],
  ["parrot", "Le leader chinois DJI domine le marché des drones", 1, false],
  ["parrot", "Adoption massive des drones dans les usages professionnels (agriculture, construction)", 2, true],
  ["parrot", "Nouvelles technologies : 4G, 4K, détection d’obstacles, photogrammétrie", 3, true],
  ["parrot", "L’AMF réclame une sanction de 950 000 € contre les dirigeants", 5, false],
  ["parrot", "La réglementation des drones évolue et encadre leurs usages", 5, false],
);

/* Banques de questions */
VF.push(
  { th: "entreprise", q: "Pour mener à bien son activité, une entreprise doit accéder à différents marchés.", a: true, x: "Plusieurs marchés en amont (travail, biens et services, équipements, capitaux) et un marché en aval." },
  { th: "entreprise", q: "L’offre croît avec le prix.", a: true, x: "Plus le prix monte, plus les vendeurs veulent vendre (ex. jouets à Noël, essence sur l’autoroute)." },
  { th: "entreprise", q: "L’entreprise doit dégager de la valeur ajoutée à l’issue de son activité et être en capacité d’autofinancement.", a: true, x: "" },
  { th: "entreprise", q: "Lors du partage de la valeur ajoutée, les banques sont les « premières servies ».", a: false, x: "Ordre : État, salariés, banques, actionnaires, entreprise." },
  { th: "entreprise", q: "La notion de classification des entreprises n’est pas nécessaire pour leurs activités quotidiennes.", a: false, x: "Les législations diffèrent selon les secteurs et la taille." },
  { th: "entreprise", q: "L’asymétrie d’information est favorable au fonctionnement du marché.", a: false, x: "Une partie forte (souvent le professionnel) profite de l’information qu’elle seule détient." },
  { th: "entreprise", q: "Par principe, l’offre et la demande sur le marché du travail sont équilibrées.", a: false, x: "Sinon il n’y aurait pas de chômage." },
);
QCM.push(
  { th: "entreprise", q: "La valeur ajoutée se calcule par…", o: ["valeur de la production − consommations intermédiaires", "chiffre d’affaires − salaires", "bénéfice − impôts", "production / facteurs de production"], a: 0, x: "La dernière formule est celle de la productivité." },
  { th: "entreprise", q: "Qui est servi en premier lors du partage de la VA ?", o: ["L’État", "Les banques", "Les actionnaires", "L’entreprise"], a: 0, x: "État, salariés, banques, actionnaires, entreprise." },
  { th: "entreprise", q: "Si l’offre est supérieure à la demande, on observe…", o: ["des invendus", "une pénurie", "le prix d’équilibre", "du chômage"], a: 0, x: "D > O : pénurie." },
  { th: "entreprise", q: "L’éclairage public est un exemple de…", o: ["bien public", "externalité", "asymétrie d’information", "pouvoir de marché"], a: 0, x: "Non rival, utile à tous : personne n’a intérêt à payer seul." },
  { th: "entreprise", q: "La pollution est un exemple de…", o: ["externalité négative", "bien public", "coût d’opportunité", "monopole"], a: 0, x: "Un coût social réel imposé à tous." },
  { th: "entreprise", q: "Les GAFAM illustrent…", o: ["le pouvoir de marché", "l’asymétrie d’information", "les biens publics", "la concurrence parfaite"], a: 0, x: "Oligopole : prix au-dessus de l’équilibre concurrentiel." },
  { th: "entreprise", q: "Lequel n’est PAS un des 4 marchés en amont ?", o: ["Le marché des produits finis de l’entreprise", "Le marché du travail", "Le marché des capitaux", "Le marché des équipements productifs"], a: 0, x: "C’est le marché en aval, où elle vend." },
  { th: "entreprise", q: "Les « 3S » du facteur travail sont…", o: ["savoir, savoir-faire, savoir-être", "salaire, sécurité, satisfaction", "stock, standard, série", "stratégie, structure, système"], a: 0, x: "" },
  { th: "prod", q: "Si l’entreprise anticipe la demande, elle produit en…", o: ["flux poussés", "flux tendus", "petite série", "juste à temps"], a: 0, x: "Sans anticipation : flux tendus." },
  { th: "prod", q: "Une forte variété de produits (différenciation) conduit à produire en…", o: ["petite série", "grande série", "flux poussés", "chaîne fordiste"], a: 0, x: "Faible variété (standardisation) : grande série." },
);
CARDS.push(
  { th: "entreprise", f: "Entreprise", b: "Centre de décision économique autonome qui gère des ressources pour produire et vendre de manière rentable des biens et services." },
  { th: "entreprise", f: "Marché", b: "Lieu de rencontre de l’offre et de la demande. Prix d’équilibre : O = D." },
  { th: "entreprise", f: "Valeur ajoutée", b: "Valeur de la production − consommations intermédiaires." },
  { th: "entreprise", f: "Partage de la VA", b: "État, salariés, banques, actionnaires, entreprise (autofinancement)." },
  { th: "entreprise", f: "Coût de production", b: "Consommations intermédiaires + coût du travail + usure du capital fixe." },
  { th: "entreprise", f: "Externalité", b: "Conséquence négative imposée à tous, coût social réel (pollution)." },
  { th: "entreprise", f: "Bien public", b: "Non rival et utile à tous (éclairage public) : personne ne veut payer seul." },
  { th: "entreprise", f: "Asymétrie d’information", b: "Une partie forte et une faible ; on s’en protège par avis, garanties, certifications, audits." },
  { th: "entreprise", f: "Pouvoir de marché", b: "Monopole ou oligopole qui fixe des prix au-dessus de l’équilibre (GAFAM)." },
  { th: "entreprise", f: "Les 4 marchés en amont", b: "Travail, biens et services, équipements productifs, capitaux." },
  { th: "rse", f: "Développement durable", b: "Répondre aux besoins du présent sans compromettre ceux des générations futures. Équitable, vivable, viable." },
  { th: "rse", f: "RSE ou ISR ?", b: "La RSE est le concept, l’ISR (investissement socialement responsable) est l’outil." },
  { th: "pp", f: "Action / dividende / plus-value", b: "Action : titre de propriété d’une part de l’entreprise. Dividende : part des bénéfices versée chaque année. Plus-value : gain entre achat et vente du titre." },
  { th: "prod", f: "Flux poussés / flux tendus", b: "Flux poussés : on anticipe la demande (stocks). Flux tendus : on produit à la commande." },
);
ORTHO.push(
  ["La valeur ___ est partagée entre les parties prenantes.", ["ajoutée", "ajouté", "ajoutées"], 0],
  ["L’___ d’information fausse le marché.", ["asymétrie", "assymétrie", "asymétrique"], 0],
  ["La pollution est une ___ négative.", ["externalité", "extérnalité", "externalitée"], 0],
);

QUEST.push(
  { th: "entreprise", q: "Définis l’entreprise et présente ses deux facteurs de production.", r: "Centre de décision économique autonome disposant de ressources (humaines, matérielles, incorporelles, financières) qu’elle gère pour produire et vendre de manière rentable des biens et services. Facteur travail : les hommes et leurs compétences (savoir, savoir-faire, savoir-être). Facteur capital : matières premières, brevets, produits semi-finis, équipements, énergie. Les deux représentent des coûts." },
  { th: "entreprise", q: "Qu’est-ce que la valeur ajoutée et comment est-elle partagée ?", r: "VA = valeur de la production − consommations intermédiaires. Partage dans l’ordre : État (impôts, charges sociales), salariés (salaires), banques (intérêts), actionnaires (dividendes), entreprise (autofinancement).", s: "va" },
  { th: "entreprise", q: "Présente les contraintes du marché qui pèsent sur l’entreprise.", r: "Externalités (pollution : coût social réel), biens publics (éclairage public : personne ne paie seul), asymétrie d’information (partie forte / faible : avis, garanties, certifications), pouvoir de marché (monopole, oligopole : prix au-dessus de l’équilibre, GAFAM)." },
  { th: "entreprise", q: "Parrot affiche un résultat de −14 M€. Quelles conséquences, et comment l’interpréter ?", r: "Conséquences : pas d’autofinancement ni de dividendes, capitaux propres touchés (dettes), image financière négative. Interprétation : parfois normal (investissements, lancement, ici virage vers le militaire et les pros) ; sinon problème structurel ou conjoncturel (coûts trop élevés, baisse des ventes, charges exceptionnelles, amende de l’AMF)." },
  { th: "prod", q: "TD5 : dans la théorie des contrats, quels sont les deux leviers, et qu’est-ce que la « solution providentielle » ? Qu’en penses-tu ?", r: "Principe taylorien : les agents sont paresseux et égoïstes. Deux leviers substituables : les incitations monétaires (une plus grosse part du gâteau) et la surveillance (avec la peur de la sanction, jusqu’au licenciement). Si on surveille mal, on paie plus ; si on surveille bien, on paie moins. La « solution providentielle » : les outils numériques de contrôle, surtout avec le télétravail qui rend la surveillance directe difficile. Avis : l’étude montre que trop de contrôle nuit aux salariés et à l’entreprise ; l’autonomie est plus productive." },
  { th: "prod", q: "TD5 : quelles conséquences à court et long terme a eu la suppression des deux check-lists ?", r: "Contexte : chaîne de boulangeries allemande (145 magasins), 2 check-lists sur 22 jugées inutiles (30 min par semaine, près d’1 h pour le gérant). Court terme : temps gagné, ventes +2,7 %, qualité inchangée, satisfaction client en légère hausse, gaspillage inchangé. Long terme : satisfaction, confiance et loyauté des salariés en hausse, équipes plus stables (moins de turnover), moins de coûts de recrutement et de formation, profit supplémentaire d’environ 1,85 M€ pour un coût quasi nul." },
  { th: "prod", q: "TD5 : quelle est la conclusion de l’autrice ?", r: "Face à la perte de sens et au stress au travail, il faut réfléchir à la nature du travail et à l’autonomie des employés : cela leur rendrait satisfaction et confiance, tout en profitant aux entreprises et donc aux caisses de l’État. L’autonomie favorise la productivité, à l’opposé du contrôle taylorien." },
  ...["dd", "va"].map(k => ({ th: "schemas", q: "Refais de mémoire : " + SCHEMAS[k].t, r: SCHEMAS[k].how.join(" "), s: k })),
);
