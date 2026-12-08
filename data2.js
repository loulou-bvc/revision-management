/* Ajouts du 07/12/2026 : CM4 « La production de biens et services » (cours du 07/12), TD5,
   schémas à savoir refaire et questions de cours type.
   Source : document de classe « Heurtel Land » (Drive). Les ajouts hors cours sont marqués « complément ». */

/* ---------- Schémas (SVG dessinés pour l'app) ---------- */
const SCHEMAS = {
ansoff: { t: "La pyramide d’Ansoff", svg: `<svg viewBox="0 0 360 230" role="img" aria-label="Pyramide d'Ansoff : décisions stratégiques en haut, de pilotage au milieu, opérationnelles en bas">
  <path class="hl" d="M180 8 L238 80 L122 80 Z"/>
  <path class="bx" d="M119 84 L241 84 L294 150 L66 150 Z"/>
  <path class="bx" d="M63 154 L297 154 L352 222 L8 222 Z"/>
  <text x="180" y="72" text-anchor="middle" class="b">Stratégiques</text>
  <text x="180" y="112" text-anchor="middle" class="b">De pilotage (tactiques)</text>
  <text x="180" y="130" text-anchor="middle">MT · missions · cadres</text>
  <text x="180" y="184" text-anchor="middle" class="b">Opérationnelles</text>
  <text x="180" y="202" text-anchor="middle">CT · objectifs · terrain</text>
  <text x="246" y="34">LT · plan</text>
  <text x="246" y="50">direction générale</text>
</svg>`, how: ["Un triangle coupé en 3 étages.", "En haut : stratégique, long terme, le plan, la direction générale.", "Au milieu : pilotage (tactique), moyen terme, les missions des cadres.", "En bas : opérationnel, court terme, les objectifs du terrain."] },

triangle: { t: "Le triangle de la performance", svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Triangle de la performance : objectif en haut, résultats en bas à gauche, moyens en bas à droite">
  <path class="hl" d="M180 34 L70 172 L290 172 Z"/>
  <text x="180" y="132" text-anchor="middle" class="b">Performance</text><text x="180" y="148" text-anchor="middle" class="b">opérationnelle</text>
  <rect class="bx" x="130" y="6" width="100" height="28" rx="8"/><text x="180" y="25" text-anchor="middle" class="b">Objectif</text>
  <rect class="bx" x="10" y="172" width="96" height="28" rx="8"/><text x="58" y="191" text-anchor="middle" class="b">Résultats</text>
  <rect class="bx" x="240" y="172" width="110" height="28" rx="8"/><text x="295" y="191" text-anchor="middle" class="b">Moyens mobilisés</text>
  <text x="112" y="100" text-anchor="end" class="a">Efficacité</text>
  <text x="248" y="100" class="a">Pertinence</text>
  <text x="180" y="214" text-anchor="middle" class="a">Efficience</text>
</svg>`, how: ["Comme dans le CM2 : objectif en haut, résultats en bas à gauche, moyens mobilisés en bas à droite, « performance opérationnelle » au centre.", "Côté gauche, objectif ↔ résultats : efficacité (effets obtenus comparés aux effets attendus).", "Côté droit, objectif ↔ moyens : pertinence (les moyens sont-ils adaptés au problème ?).", "En bas, résultats ↔ moyens : efficience (ressources humaines, matérielles, financières mises en œuvre comparées aux effets)."] },

rse: { t: "Les 3 finalités de la RSE", svg: `<svg viewBox="0 0 360 230" role="img" aria-label="Trois cercles : économique, sociale, sociétale ; au centre la RSE">
  <circle class="bx o" cx="140" cy="84" r="70"/><circle class="bx o" cx="220" cy="84" r="70"/><circle class="bx o" cx="180" cy="148" r="70"/>
  <text x="114" y="58" text-anchor="middle" class="b">Économique</text><text x="110" y="74" text-anchor="middle">profit,</text><text x="110" y="88" text-anchor="middle">pérennité</text>
  <text x="246" y="58" text-anchor="middle" class="b">Sociale</text><text x="250" y="74" text-anchor="middle">bien-être</text><text x="250" y="88" text-anchor="middle">salariés</text>
  <text x="180" y="170" text-anchor="middle" class="b">Sociétale</text><text x="180" y="186" text-anchor="middle">éthique,</text><text x="180" y="200" text-anchor="middle">environnement</text>
  <text x="180" y="124" text-anchor="middle" class="a">RSE</text>
</svg>`, how: ["Trois cercles qui se recoupent.", "Économique : profit et pérennité. Sociale : bien-être des salariés. Sociétale : éthique et environnement.", "Au centre, là où les trois se croisent : la RSE (développement durable)."] },

pp: { t: "Carte des parties prenantes", svg: `<svg viewBox="0 0 360 260" role="img" aria-label="Parties prenantes internes dans l'entreprise, externes autour">
  <rect class="hl" x="100" y="62" width="160" height="104" rx="12"/>
  <text x="180" y="84" text-anchor="middle" class="a">INTERNES</text>
  <text x="180" y="106" text-anchor="middle">Salariés</text>
  <text x="180" y="124" text-anchor="middle">Dirigeants, CA</text>
  <text x="180" y="142" text-anchor="middle">Syndicats</text>
  <rect class="bx" x="96" y="176" width="168" height="26" rx="13"/>
  <text x="180" y="194" text-anchor="middle" class="b">Actionnaires : I et E</text>
  <text x="180" y="20" text-anchor="middle" class="b">EXTERNES</text>
  <text x="60" y="40" text-anchor="middle">Clients</text><text x="300" y="40" text-anchor="middle">Fournisseurs</text>
  <text x="50" y="100" text-anchor="middle">Banques</text><text x="310" y="100" text-anchor="middle">État</text>
  <text x="50" y="140" text-anchor="middle">Concurrents</text><text x="310" y="140" text-anchor="middle">Riverains</text>
  <text x="60" y="240" text-anchor="middle">Médias</text><text x="180" y="240" text-anchor="middle">ONG</text><text x="300" y="240" text-anchor="middle">Collectivités</text>
</svg>`, how: ["Un rectangle au centre : l’entreprise, avec les PP internes (salariés, dirigeants, syndicats).", "Les actionnaires à part, juste sous le rectangle : internes ET externes.", "Autour, les PP externes : clients, fournisseurs, banques, État, riverains, médias, ONG.", "Pour chaque acteur, sache dire ses attentes (tableau du TD3)."] },

demarche: { t: "La démarche stratégique", svg: `<svg viewBox="0 0 360 300" role="img" aria-label="Finalité, diagnostic SWOT, choix stratégique, objectifs, mise en oeuvre et contrôle">
  <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="af"/></marker></defs>
  <rect class="bx" x="80" y="8" width="200" height="34" rx="8"/><text x="180" y="30" text-anchor="middle" class="b">Finalité (mission)</text>
  <rect class="hl" x="20" y="62" width="320" height="50" rx="8"/><text x="180" y="82" text-anchor="middle" class="b">1. Diagnostic (SWOT)</text>
  <text x="180" y="100" text-anchor="middle">interne : forces, faiblesses · externe : PESTEL, Porter</text>
  <rect class="bx" x="20" y="132" width="320" height="50" rx="8"/><text x="180" y="152" text-anchor="middle" class="b">2. Choix stratégique</text>
  <text x="180" y="170" text-anchor="middle">+ attentes des PP + vision du dirigeant</text>
  <rect class="bx" x="20" y="202" width="320" height="34" rx="8"/><text x="180" y="224" text-anchor="middle" class="b">3. Objectifs puis mise en œuvre</text>
  <rect class="bx" x="20" y="256" width="320" height="34" rx="8"/><text x="180" y="278" text-anchor="middle" class="b">4. Contrôle, mesures correctives</text>
  <path class="ln" d="M180 42 V60" marker-end="url(#ar)"/><path class="ln" d="M180 112 V130" marker-end="url(#ar)"/><path class="ln" d="M180 182 V200" marker-end="url(#ar)"/><path class="ln" d="M180 236 V254" marker-end="url(#ar)"/>
</svg>`, how: ["Tout part de la finalité (la mission, aujourd’hui la RSE).", "1. Diagnostic : SWOT = interne (forces, faiblesses) + externe (PESTEL, 5 forces de Porter).", "2. Choix stratégique : on ajoute les attentes des parties prenantes et la vision du dirigeant (ce n’est pas QUE le diagnostic).", "3. Fixation des objectifs, puis mise en œuvre.", "4. Contrôle et mesures correctives (amélioration continue)."] },

swot: { t: "La matrice SWOT (FFOM)", svg: `<svg viewBox="-14 0 374 230" role="img" aria-label="Matrice SWOT : forces et faiblesses en interne, opportunités et menaces en externe">
  <text x="140" y="18" text-anchor="middle" class="a">Positif</text><text x="270" y="18" text-anchor="middle" class="a">Négatif</text>
  <rect class="hl" x="76" y="28" width="128" height="90"/><rect class="bx" x="206" y="28" width="128" height="90"/>
  <rect class="hl" x="76" y="120" width="128" height="90"/><rect class="bx" x="206" y="120" width="128" height="90"/>
  <text x="140" y="68" text-anchor="middle" class="b">Forces</text><text x="140" y="86" text-anchor="middle">Strengths</text>
  <text x="270" y="68" text-anchor="middle" class="b">Faiblesses</text><text x="270" y="86" text-anchor="middle">Weaknesses</text>
  <text x="140" y="160" text-anchor="middle" class="b">Opportunités</text><text x="140" y="178" text-anchor="middle">Opportunities</text>
  <text x="270" y="160" text-anchor="middle" class="b">Menaces</text><text x="270" y="178" text-anchor="middle">Threats</text>
  <text x="66" y="68" text-anchor="end" class="b">Interne</text><text x="66" y="84" text-anchor="end">ressources</text><text x="66" y="98" text-anchor="end">compétences</text>
  <text x="66" y="160" text-anchor="end" class="b">Externe</text><text x="66" y="176" text-anchor="end">PESTEL,</text><text x="66" y="190" text-anchor="end">Porter</text>
</svg>`, how: ["Un tableau 2 × 2.", "Ligne du haut, interne : forces | faiblesses (ressources, compétences, avantage concurrentiel).", "Ligne du bas, externe : opportunités | menaces (vient du PESTEL et des 5 forces de Porter).", "Termine par une phrase de synthèse (ex. Patagonia : forte image, mais prix élevés et concurrence accrue)."] },

porter: { t: "Les 5 forces de Porter", svg: `<svg viewBox="0 0 360 250" role="img" aria-label="Cinq forces de Porter autour de la concurrence du secteur">
  <defs><marker id="ap" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="af"/></marker></defs>
  <rect class="hl" x="110" y="98" width="140" height="54" rx="8"/><text x="180" y="120" text-anchor="middle" class="b">Rivalité entre</text><text x="180" y="138" text-anchor="middle" class="b">concurrents</text>
  <rect class="bx" x="110" y="10" width="140" height="44" rx="8"/><text x="180" y="30" text-anchor="middle">Menace des</text><text x="180" y="46" text-anchor="middle">nouveaux entrants</text>
  <rect class="bx" x="110" y="196" width="140" height="44" rx="8"/><text x="180" y="216" text-anchor="middle">Menace des</text><text x="180" y="232" text-anchor="middle">produits de substitution</text>
  <rect class="bx" x="4" y="103" width="88" height="44" rx="8"/><text x="48" y="122" text-anchor="middle">Pouvoir des</text><text x="48" y="138" text-anchor="middle">fournisseurs</text>
  <rect class="bx" x="268" y="103" width="88" height="44" rx="8"/><text x="312" y="122" text-anchor="middle">Pouvoir des</text><text x="312" y="138" text-anchor="middle">clients</text>
  <path class="ln" d="M180 54 V96" marker-end="url(#ap)"/><path class="ln" d="M180 196 V154" marker-end="url(#ap)"/><path class="ln" d="M92 125 H108" marker-end="url(#ap)"/><path class="ln" d="M268 125 H252" marker-end="url(#ap)"/>
</svg>`, how: ["Au centre : la rivalité entre concurrents du secteur (schéma du CM3).", "En haut : menace des nouveaux entrants. En bas : menace des produits de substitution.", "À gauche : pouvoir de négociation des fournisseurs. À droite : pouvoir de négociation des clients.", "Des flèches vers le centre. Certains ajoutent l’État comme 6ᵉ force (complément)."] },

pdca: { t: "La roue de Deming (PDCA)", svg: `<svg viewBox="0 0 360 230" role="img" aria-label="Roue de Deming : Plan, Do, Check, Act, qui monte une pente, calée par la norme">
  <path class="ln" d="M10 214 L350 86"/>
  <circle class="bx" cx="175" cy="76" r="72"/>
  <path class="ln" d="M175 4 V148 M103 76 H247"/>
  <text x="141" y="50" text-anchor="middle" class="b">Plan</text><text x="141" y="66" text-anchor="middle">planifier</text>
  <text x="209" y="50" text-anchor="middle" class="b">Do</text><text x="209" y="66" text-anchor="middle">faire</text>
  <text x="209" y="98" text-anchor="middle" class="b">Check</text><text x="209" y="114" text-anchor="middle">vérifier</text>
  <text x="141" y="98" text-anchor="middle" class="b">Act</text><text x="141" y="114" text-anchor="middle">corriger</text>
  <g transform="rotate(-20.6 150 152)"><rect class="hl" x="120" y="139" width="60" height="22" rx="4"/><text x="150" y="154" text-anchor="middle" class="a">norme</text></g>
  <text x="290" y="180" text-anchor="middle" class="a">Kaizen : on monte</text><text x="290" y="196" text-anchor="middle" class="a">petit pas par petit pas</text>
</svg>`, how: ["Un cercle coupé en 4 : Plan (planifier), Do (faire), Check (vérifier), Act (corriger, améliorer).", "La roue monte une pente : c’est l’amélioration continue (Kaizen).", "Une cale sous la roue (la norme, le standard) l’empêche de redescendre.", "La cale et la pente sont un complément classique : le cours dit seulement « roue de Deming, amélioration continue PDCA »."] },

ishikawa: { t: "Le diagramme d’Ishikawa (cause / effet)", svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Diagramme en arête de poisson : cinq familles de causes vers l'effet">
  <defs><marker id="ai" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="af"/></marker></defs>
  <path class="ln" d="M14 110 H268" marker-end="url(#ai)"/>
  <rect class="hl" x="272" y="88" width="82" height="44" rx="8"/><text x="313" y="108" text-anchor="middle" class="b">Effet</text><text x="313" y="124" text-anchor="middle">(problème)</text>
  <path class="ln" d="M40 30 L80 110 M130 30 L170 110 M220 30 L260 110 M60 190 L100 110 M170 190 L210 110"/>
  <text x="40" y="22" text-anchor="middle" class="b">Main-d’œuvre</text><text x="130" y="22" text-anchor="middle" class="b">Méthodes</text><text x="220" y="22" text-anchor="middle" class="b">Matériel</text>
  <text x="60" y="206" text-anchor="middle" class="b">Matières</text><text x="170" y="206" text-anchor="middle" class="b">Milieu</text>
</svg>`, how: ["Une arête centrale qui pointe vers l’effet (le problème qualité), à droite.", "Des arêtes obliques : les familles de causes. Classiquement les 5 M : main-d’œuvre, méthodes, matériel, matières, milieu (complément : le cours ne détaille pas les familles).", "Sous chaque famille, on note les causes trouvées. Outil utilisé dans les cercles de qualité."] },

taylor: { t: "Taylorisme → fordisme → toyotisme", svg: `<svg viewBox="0 0 360 250" role="img" aria-label="Frise : taylorisme, fordisme, crise des années 70, toyotisme, organisation par projet">
  <defs><marker id="at" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="af"/></marker></defs>
  <path class="ln" d="M30 14 V236" marker-end="url(#at)"/>
  <circle class="hl" cx="30" cy="30" r="7"/><text x="48" y="26" class="b">Taylor : l’OST</text><text x="48" y="42">salaire au rendement, chronométrage, divisions H et V</text>
  <circle class="hl" cx="30" cy="80" r="7"/><text x="48" y="76" class="b">Ford : travail à la chaîne</text><text x="48" y="92">standardisation, « five dollars a day »</text>
  <circle class="bx" cx="30" cy="130" r="7"/><text x="48" y="126" class="b">Fin 60, années 70-80 : remise en cause</text><text x="48" y="142">pénibilité, stocks, hiérarchie, demande diversifiée</text>
  <circle class="hl" cx="30" cy="180" r="7"/><text x="48" y="176" class="b">Toyotisme (Ohno, 1962)</text><text x="48" y="192">flux tendus, Kanban, Kaizen, 5 zéros</text>
  <circle class="hl" cx="30" cy="224" r="7"/><text x="48" y="220" class="b">Aujourd’hui : organisation par projet</text>
</svg>`, how: ["Une frise de haut en bas.", "Taylor : OST (salaire au rendement, chronométrage, division horizontale et verticale).", "Ford : chaîne de montage, standardisation, salaires élevés.", "Crise fin des années 60 / années 70-80 : pénibilité, stocks, hiérarchie, demande qui se diversifie.", "Toyotisme : flux tendus, Kanban, Kaizen, 5 zéros. Puis organisation par projet."] },
};

/* ---------- Thèmes ajoutés ---------- */
THEMES.splice(THEMES.findIndex(t => t.id === "diriger"), 0,
  { id: "prod", t: "Production et organisation du travail", s: "CM4 du 07/12 et TD5" });
THEMES.push({ id: "schemas", t: "Schémas à savoir refaire", s: "Ansoff, SWOT, Porter, PDCA, Ishikawa…" });

/* ---------- Fiches ajoutées ---------- */
CHAPS.splice(CHAPS.findIndex(c => c.id === "diriger"), 0,
{ id: "prod", t: "La production de biens et services", s: "CM4, cours du 07/12, et TD5 « La production et l’innovation »", sec: [
  { h: "Définition de la production", b: [
    ["def", "Production", "combinaison de facteurs de production (facteur travail + facteur capital) pour transformer des matières premières et des encours en produits finis."],
    ["p", "Une combinaison efficiente permet de faire du profit et de satisfaire les parties prenantes. Efficience : atteindre l’objectif en optimisant les ressources utilisées. Efficacité : mener l’action à son terme."],
  ]},
  { h: "Les facteurs de production", b: [
    ["tab", ["Facteur travail : les hommes", "Facteur capital"], [
      ["Adapter les hommes aux besoins de l’entreprise (GPEC : gestion prévisionnelle des emplois et des compétences)", "Facteurs matériels : capital technique fixe (équipements productifs), matières et produits semi-finis"],
      ["Flexibilité du travail : s’adapter aux besoins fluctuants de l’environnement", "Ressources financières : investissements, fonds de roulement, trésorerie"],
      ["Motivation et intégration du personnel", "Organisation de la production"],
    ]],
    ["p", "Le facteur travail tend à reculer au profit du facteur capital (automatisation, robots) : vrai au TD5."],
  ]},
  { h: "Productivité et économies d’échelle", b: [
    ["def", "Productivité", "rapport entre la valeur de la production et la quantité de facteur de production utilisée (ou son coût). Productivité = production / facteur de production. Elle s’exprime en euros, en volume ou par tête et mesure l’efficacité de la combinaison productive."],
    ["li", [
      "« Gains de productivité » : la production augmente et/ou les facteurs utilisés baissent.",
      "Si la production augmente, la productivité n’augmente pas automatiquement.",
      "Ex. : productivité du travail, la production augmente avec le même nombre de salariés (ou moins).",
    ]],
    ["def", "Économies d’échelle", "diminution du coût moyen de production qui résulte de l’accroissement des quantités produites. Les coûts fixes (machines, bâtiments) sont les mêmes quel que soit le volume : produire en grande série baisse le coût unitaire."],
    ["p", "Les gains de productivité rendent l’entreprise performante et augmentent les richesses créées, d’où l’enjeu du partage de ces richesses entre parties prenantes."],
  ]},
  { h: "Choisir un mode de production", b: [
    ["p", "Deux variables : la demande et le produit (les besoins exprimés). Attention à l’efficience, donc aux coûts de production."],
    ["tab", ["Variable", "Réponse", "Mode de production"], [
      ["Anticipation de la demande ?", "Oui", "Production en flux poussés (on produit avant de vendre, stocks)"],
      ["Anticipation de la demande ?", "Non", "Production en flux tendus (on produit à la commande)"],
      ["Variété des produits", "Faible : standardisation", "Production en grande série"],
      ["Variété des produits", "Forte : différenciation", "Production en petite série"],
    ]],
    ["li", [
      "Production en grande série : anticipe la demande, permet la standardisation et les économies d’échelle.",
      "Une standardisation des produits ne passe PAS par la petite série (faux au TD5).",
    ]],
  ]},
  { h: "Taylor : l’organisation scientifique du travail", b: [
    ["who", "F. W. Taylor (1856-1915)", "contexte d’industrialisation et d’exode rural (campagne vers ville). Il crée l’OST, une démarche scientifique du travail : le « one best way »."],
    ["ol", [
      "Salaire au rendement (à la pièce) : la carotte et le bâton.",
      "Chronométrage des activités et contrôle.",
      "Division horizontale du travail : découper le processus, une tâche simple par ouvrier (ex. un boulon par personne, toujours le même).",
      "Division verticale du travail : ceux qui conçoivent (cols blancs) et ceux qui exécutent (ouvriers).",
    ]],
    ["p", "Idée : les intérêts des salariés convergent avec ceux de l’entreprise."],
  ]},
  { h: "Le fordisme", b: [
    ["who", "H. Ford", "application particulière du taylorisme : le travail à la chaîne."],
    ["li", [
      "Chaînes de montage et convoyeurs (on évite les déplacements).",
      "Standardisation des produits (la Ford T noire).",
      "Salaires fixes élevés : « five dollars a day ».",
    ]],
    ["p", "Effets : favorise la consommation des ménages et la productivité. Le modèle se généralise aux industries de biens de consommation jusqu’aux années 70."],
  ]},
  { h: "La remise en cause (fin des années 60, années 70-80)", b: [
    ["li", [
      "Conditions de travail pénibles : cadences infernales liées au chronométrage.",
      "Stocks trop importants : production en série et moins de débouchés après la reconstruction.",
      "Suprématie de la hiérarchie : « non à la bureaucratie ».",
      "Conséquences : maladies professionnelles, absentéisme, vols, sabotages, grèves, donc perte de productivité.",
    ]],
    ["p", "Épuisement économique du modèle : la standardisation ne colle plus aux goûts qui se diversifient, et le modèle manque de flexibilité face aux fluctuations du marché."],
  ]},
  { h: "Le toyotisme et les 5 zéros", b: [
    ["who", "Taiichi Ohno", "1962 : Toyota adopte l’« ohnisme »."],
    ["li", [
      "Priorité à la réduction des coûts et du gaspillage.",
      "Recherche de la qualité optimale.",
      "Production à flux tendus, en fonction de la demande : on évite les stocks (pilotage par l’aval).",
      "Amélioration continue à tous les niveaux : le Kaizen (avancer petit pas par petit pas).",
    ]],
    ["tab", ["Toyotisme", "Fordisme"], [
      ["Juste à temps (flux tendus), on attend la demande : zéro stock, zéro délai", "Planification : stocks et délais importants"],
      ["Kanban (étiquette) : l’information circule directement entre équipes : zéro papier", "Information hiérarchisée, centralisée"],
      ["Autonomie et implication des équipes : zéro défaut", "Division verticale : fort taux d’encadrement"],
      ["Polyvalence, qualification, entretien des machines : zéro panne", "Division horizontale : ouvriers très spécialisés"],
    ]],
    ["p", "Aujourd’hui on ajoute zéro accident et zéro pollution."],
    ["exam", "Sais citer les 5 zéros : stock, délai, papier, défaut, panne."],
  ]},
  { h: "La recherche de qualité", b: [
    ["li", [
      "Satisfaction du client : normes nationales ou internationales (NF, ISO), labels (AFNOR en France). Étendues à tout le fonctionnement (ex. ISO 14000 : environnement).",
      "Assurance qualité : certification de l’entreprise, valable 3 ans, après un audit par un organisme indépendant. C’est un argument commercial et une exigence dans les contrats internationaux.",
    ]],
    ["def", "TQM (Total Quality Management)", "management de la qualité né au Japon dans les années 50 : la qualité n’est pas une activité séparée mais un aspect de toute la gestion. Objectif : amélioration continue (Kaizen)."],
    ["def", "Roue de Deming (PDCA)", "Plan, Do, Check, Act : le cycle de l’amélioration continue."],
    ["def", "Diagramme d’Ishikawa", "outil de résolution de problème qui relie les causes à un effet (arête de poisson)."],
    ["def", "Cercles de qualité", "petits groupes (10 personnes max) de salariés volontaires, d’un même service ou de fonctions équivalentes, qui se réunissent pour examiner les problèmes de qualité et proposer des solutions."],
  ]},
  { h: "Aujourd’hui : l’organisation par projet", b: [
    ["li", [
      "Équipes pluridisciplinaires qui remettent en cause l’organisation traditionnelle.",
      "Peu de hiérarchie : le chef de projet est animateur et responsable.",
      "Budget et locaux propres.",
      "Organisation selon un délai, les compétences, les contraintes techniques, les types de contrats.",
      "Forte collaboration avec les entreprises partenaires.",
    ]],
  ]},
  { h: "Innovation, brevets, gouvernance (TD5)", b: [
    ["def", "Brevet", "protège une invention pendant 20 ans (une somme est à verser chaque année). Conditions : invention nouvelle (pas d’antériorité technique), issue d’une recherche, susceptible d’application industrielle."],
    ["p", "Si un État ne protège pas l’innovation (brevets), cela peut entraîner chômage, perte de rentabilité des sociétés, contrefaçons."],
    ["def", "Gouvernance", "ensemble des mécanismes qui permettent de contrôler et de réguler le comportement des dirigeants."],
    ["p", "Associations, ONG et groupements professionnels disposent de moyens d’action efficaces pour exercer un contre-pouvoir (cf. TD3)."],
    ["p", "Analyse de texte du TD5 (Le Monde, 30/10/2025, « L’autonomie favorise la productivité des salariés ») : voir les questions de cours type."],
  ]},
]});

CHAPS.push({ id: "schemas", t: "Schémas à savoir refaire", s: "À reproduire de mémoire sur ta copie, avec la méthode pour chacun", sec:
  Object.keys(SCHEMAS).map(k => ({ h: SCHEMAS[k].t, b: [["svg", k], ["ol", SCHEMAS[k].how]] }))
});

/* ---------- Banques de questions ---------- */
QCM.push(
  { th: "prod", q: "La productivité se calcule par…", o: ["production / facteur de production", "facteur de production / production", "chiffre d’affaires / bénéfice", "production − coûts"], a: 0, x: "Elle mesure l’efficacité de la combinaison productive." },
  { th: "prod", q: "Une économie d’échelle, c’est…", o: ["la baisse du coût moyen quand les quantités produites augmentent", "la baisse des salaires pour produire plus", "la hausse des prix quand la demande augmente", "produire en petite série pour mieux vendre"], a: 0, x: "Les coûts fixes sont répartis sur plus d’unités." },
  { th: "prod", q: "Lequel n’est PAS un principe de l’OST de Taylor ?", o: ["L’autonomie des équipes", "Le salaire au rendement", "Le chronométrage", "La division verticale du travail"], a: 0, x: "L’autonomie des équipes vient du toyotisme." },
  { th: "prod", q: "« Five dollars a day », c’est…", o: ["Ford", "Taylor", "Ohno", "Deming"], a: 0, x: "Salaires fixes élevés pour fidéliser et faire consommer." },
  { th: "prod", q: "Le Kanban est…", o: ["une étiquette qui fait circuler l’information entre équipes", "un outil de chronométrage", "une norme ISO", "un cercle de qualité"], a: 0, x: "Il vise le zéro papier, en flux tendus." },
  { th: "prod", q: "Lequel ne fait PAS partie des 5 zéros ?", o: ["Zéro salarié", "Zéro stock", "Zéro défaut", "Zéro panne"], a: 0, x: "Les 5 zéros : stock, délai, papier, défaut, panne." },
  { th: "prod", q: "Le Kaizen désigne…", o: ["l’amélioration continue", "le juste à temps", "le travail à la chaîne", "la certification qualité"], a: 0, x: "Avancer petit pas par petit pas, à tous les niveaux." },
  { th: "prod", q: "La certification qualité est valable…", o: ["3 ans, après un audit indépendant", "à vie", "1 an, délivrée par l’État", "20 ans, comme un brevet"], a: 0, x: "" },
  { th: "prod", q: "Un brevet protège une invention pendant…", o: ["20 ans", "5 ans", "50 ans", "à vie"], a: 0, x: "Avec une somme à verser chaque année." },
  { th: "prod", q: "Les cercles de qualité réunissent…", o: ["10 salariés volontaires au maximum", "tous les cadres de l’entreprise", "les actionnaires et le CA", "des consultants externes"], a: 0, x: "D’un même service ou de fonctions équivalentes." },
  { th: "prod", q: "Le toyotisme pilote la production…", o: ["par l’aval : en fonction de la demande", "par l’amont : en fonction des stocks", "par la hiérarchie", "par le chronométrage"], a: 0, x: "Flux tendus, pas de stocks." },
  { th: "prod", q: "La GPEC sert à…", o: ["adapter les hommes aux besoins de l’entreprise", "calculer la productivité du capital", "certifier la qualité", "protéger une invention"], a: 0, x: "Gestion prévisionnelle des emplois et des compétences." },
  { th: "prod", q: "La gouvernance d’entreprise désigne…", o: ["les mécanismes qui contrôlent et régulent les dirigeants", "le pouvoir de l’État sur les entreprises", "l’organisation de la production", "les syndicats"], a: 0, x: "" },
);

VF.push(
  { th: "prod", q: "Le taylorisme a mis en place une organisation scientifique du travail qui repose sur un salaire au rendement.", a: true, x: "OST : salaire à la pièce, chronométrage, divisions horizontale et verticale." },
  { th: "prod", q: "Le Kaizen est la désignation de la recherche d’amélioration continue.", a: true, x: "Petit pas par petit pas, à tous les niveaux hiérarchiques." },
  { th: "prod", q: "Les associations, les ONG et les groupements professionnels ne disposent pas de moyens d’action efficaces pour exercer un contre-pouvoir.", a: false, x: "Ils pèsent par la pression (médias, procès, image) : cf. ArcelorMittal au TD3." },
  { th: "prod", q: "La gouvernance de l’entreprise désigne l’ensemble des mécanismes qui permettent de contrôler et de réguler le comportement des dirigeants.", a: true, x: "" },
  { th: "prod", q: "Le facteur travail tend à disparaître au profit du facteur capital.", a: true, x: "Automatisation, robotisation : le capital remplace une partie du travail." },
  { th: "prod", q: "Le taylorisme repose entre autres sur un « découpage » horizontal et vertical du travail.", a: true, x: "Horizontal : une tâche par ouvrier. Vertical : conception / exécution." },
  { th: "prod", q: "La production en série anticipe la demande.", a: true, x: "On produit d’abord, on vend ensuite (d’où les stocks)." },
  { th: "prod", q: "Une recherche de standardisation des produits passe par une production en petite série.", a: false, x: "La standardisation passe par la grande série (Ford T)." },
  { th: "prod", q: "L’économie d’échelle est la diminution du coût moyen de production qui résulte de l’accroissement des quantités produites.", a: true, x: "Les coûts fixes se répartissent sur plus d’unités." },
  { th: "prod", q: "Le toyotisme repose sur une recherche de l’amélioration continue qui peut reposer sur la recherche des 5 zéros.", a: true, x: "Stock, délai, papier, défaut, panne." },
  { th: "prod", q: "Si un État ne protège pas l’innovation (brevets), cela peut entraîner du chômage, une perte de rentabilité et des contrefaçons.", a: true, x: "" },
  { th: "prod", q: "On peut obtenir un brevet si l’invention n’est pas connue, si elle est issue d’une recherche et susceptible d’application industrielle.", a: true, x: "Nouveauté, activité inventive, application industrielle." },
  { th: "prod", q: "Un brevet protège une invention pendant 20 ans.", a: true, x: "Avec une annuité à payer chaque année." },
  { th: "prod", q: "Si la production augmente, la productivité augmente forcément.", a: false, x: "Pas automatique : il faut comparer aux facteurs utilisés." },
  { th: "prod", q: "Le fordisme repose sur des produits diversifiés pour suivre les goûts des clients.", a: false, x: "Standardisation (Ford T noire) : c’est justement une cause de sa remise en cause." },
);

CARDS.push(
  { th: "prod", f: "Production", b: "Combiner facteur travail et facteur capital pour transformer matières premières et encours en produits finis." },
  { th: "prod", f: "Productivité", b: "Production / facteur de production. Mesure l’efficacité de la combinaison productive." },
  { th: "prod", f: "Économies d’échelle", b: "Baisse du coût moyen quand les quantités produites augmentent (coûts fixes répartis)." },
  { th: "prod", f: "OST (Taylor) : 4 principes", b: "Salaire au rendement, chronométrage et contrôle, division horizontale, division verticale." },
  { th: "prod", f: "Fordisme", b: "Travail à la chaîne, standardisation (Ford T), « five dollars a day »." },
  { th: "prod", f: "Toyotisme (Ohno, 1962)", b: "Réduction des coûts et du gaspillage, qualité, flux tendus, Kaizen." },
  { th: "prod", f: "Les 5 zéros", b: "Zéro stock, zéro délai, zéro papier, zéro défaut, zéro panne." },
  { th: "prod", f: "Kanban", b: "Étiquette : l’information circule directement entre équipes (zéro papier)." },
  { th: "prod", f: "Juste à temps", b: "Produire en flux tendus selon la demande, sans stock (pilotage par l’aval)." },
  { th: "prod", f: "TQM", b: "Total Quality Management : la qualité est un aspect de toute la gestion, pas une activité à part." },
  { th: "prod", f: "Roue de Deming", b: "PDCA : Plan, Do, Check, Act. Amélioration continue." },
  { th: "prod", f: "Cercle de qualité", b: "Petit groupe (10 max) de salariés volontaires qui cherchent des solutions aux problèmes de qualité." },
  { th: "prod", f: "Brevet", b: "Protège 20 ans. Conditions : nouveauté, issue d’une recherche, application industrielle." },
  { th: "prod", f: "Gouvernance", b: "Mécanismes qui contrôlent et régulent le comportement des dirigeants." },
  { th: "prod", f: "GPEC", b: "Gestion prévisionnelle des emplois et des compétences : adapter les hommes aux besoins." },
);

ORTHO.push(
  ["Le ___ repose sur l’OST.", ["taylorisme", "tailorisme", "taylorisne"], 0],
  ["La ___ mesure l’efficacité de la combinaison productive.", ["productivité", "productivitée", "productibilité"], 0],
  ["Les économies d’___ baissent le coût moyen.", ["échelle", "échèle", "echelle"], 0],
  ["Le ___ de Toyota vise les 5 zéros.", ["toyotisme", "toyotime", "toyoutisme"], 0],
  ["Le diagramme d’___ relie causes et effet.", ["Ishikawa", "Ishikawha", "Ichikawa"], 0],
  ["La roue de ___ illustre le PDCA.", ["Deming", "Demming", "Deeming"], 0],
);

CHECK.push("Si on te demande un schéma : titre, légende, flèches à la règle (Ansoff, SWOT, Porter…)");

/* ---------- Questions de cours type (réponse rédigée, auto-évaluée) ---------- */
const QUEST = [
  { th: "prod", q: "Définis la productivité et donne sa formule.", r: "La productivité d’un facteur est le rapport entre la production et la quantité de facteur utilisée : productivité = production / facteur de production (en euros, en volume ou par tête). Elle mesure l’efficacité de la combinaison productive. Des gains de productivité = plus de production et/ou moins de facteurs." },
  { th: "prod", q: "Définis le taylorisme et présente ses principes.", r: "Organisation scientifique du travail (OST) de F. W. Taylor (1856-1915), le « one best way ». 4 principes : salaire au rendement (à la pièce), chronométrage et contrôle, division horizontale (une tâche simple par ouvrier), division verticale (conception / exécution). Idée : les intérêts des salariés convergent avec ceux de l’entreprise." },
  { th: "prod", q: "Qu’apporte le fordisme par rapport au taylorisme ?", r: "Application du taylorisme avec le travail à la chaîne : chaînes de montage et convoyeurs, standardisation des produits (Ford T noire), salaires fixes élevés (« five dollars a day »). Effets : hausse de la productivité et de la consommation des ménages ; modèle généralisé jusqu’aux années 70." },
  { th: "prod", q: "Pourquoi le modèle taylorien-fordiste est-il remis en cause ?", r: "Fin des années 60 : conditions pénibles (cadences), stocks trop importants, poids de la hiérarchie. Conséquences : maladies professionnelles, absentéisme, sabotages, grèves, donc perte de productivité. Années 70-80 : la standardisation ne suit plus des goûts qui se diversifient et le modèle manque de flexibilité." },
  { th: "prod", q: "Présente le toyotisme en l’opposant au fordisme.", r: "Toyotisme (Ohno, 1962) : réduire coûts et gaspillage, qualité optimale, flux tendus selon la demande, amélioration continue (Kaizen). En opposition au fordisme : juste à temps (zéro stock, zéro délai) au lieu de stocks planifiés ; Kanban (zéro papier) au lieu d’une info hiérarchisée ; autonomie des équipes (zéro défaut) au lieu d’un fort encadrement ; polyvalence (zéro panne) au lieu d’ouvriers spécialisés.", s: "taylor" },
  { th: "prod", q: "Qu’est-ce qu’une économie d’échelle ? Donne un exemple.", r: "La baisse du coût moyen de production quand les quantités produites augmentent : les coûts fixes (machines, bâtiments) sont répartis sur plus d’unités. Ex. : produire 10 000 voitures au lieu de 1 000 sur la même chaîne réduit le coût de chaque voiture. Patagonia profite des économies d’échelle de ses fournisseurs." },
  { th: "prod", q: "Comment une entreprise peut-elle garantir la qualité ?", r: "Normes (NF, ISO, ISO 14000) et labels (AFNOR) ; certification qualité valable 3 ans après un audit indépendant (argument commercial, exigence des contrats). Management de la qualité totale (TQM) avec amélioration continue (Kaizen, roue de Deming PDCA), outils comme le diagramme d’Ishikawa, utilisés dans les cercles de qualité.", s: "pdca" },
  { th: "prod", q: "Quelles sont les caractéristiques de l’organisation par projet ?", r: "Équipes pluridisciplinaires, peu de hiérarchie (chef de projet animateur et responsable), budget et locaux propres, organisation selon un délai, les compétences et les contraintes techniques, forte collaboration avec les entreprises partenaires." },
  { th: "prod", q: "À quelles conditions obtient-on un brevet, et pourquoi l’État doit-il protéger l’innovation ?", r: "Invention nouvelle (pas d’antériorité), issue d’une recherche, susceptible d’application industrielle. Protection 20 ans contre une annuité. Sans protection : contrefaçons, perte de rentabilité des sociétés, chômage." },
  { th: "perf", q: "Distingue efficacité, efficience et pertinence.", r: "Efficacité : atteindre l’objectif (résultats / objectifs). Efficience : l’atteindre avec la meilleure allocation des ressources (résultats / moyens). Pertinence : adéquation entre objectifs et moyens. Ensemble : le triangle de la performance.", s: "triangle" },
  { th: "perf", q: "Présente les niveaux de décision selon Ansoff.", r: "Stratégiques : long terme, le plan, la direction générale, souvent irréversibles. De pilotage (tactiques) : moyen terme, les missions des cadres. Opérationnelles : court terme, les objectifs du terrain. Dans les PME, l’opérationnel prend souvent le pas.", s: "ansoff" },
  { th: "rse", q: "Définis la RSE et ses finalités.", r: "Responsabilité sociétale des entreprises : intégrer volontairement les préoccupations sociales et environnementales à l’activité. 3 finalités : économique (profit, pérennité), sociale (bien-être des salariés), sociétale (éthique, environnement).", s: "rse" },
  { th: "pp", q: "Qu’est-ce qu’une partie prenante ? Classe-les.", r: "Individu ou groupe en relation avec l’entreprise qui peut affecter ses décisions ou être affecté par elles. Internes (salariés, dirigeants, syndicats) / externes (clients, fournisseurs, banques, État, riverains, médias, ONG) ; actionnaires à cheval. Primaires (lien direct et formalisé) / secondaires (agissent par la pression).", s: "pp" },
  { th: "strat", q: "Définis la stratégie et décris la démarche stratégique.", r: "Stratégie : combinaison des objectifs et des moyens choisis pour les atteindre, à partir d’une analyse de l’environnement. Démarche : finalité → diagnostic SWOT (interne + externe) → choix stratégique (avec attentes des PP et vision du dirigeant) → objectifs et mise en œuvre → contrôle.", s: "demarche" },
  { th: "strat", q: "Construis la matrice SWOT de Patagonia.", r: "Forces : forte image de marque, engagement environnemental unique, communauté fidèle, innovation durable (brevets), entreprise libérée. Faiblesses : prix élevés, dépendance à des matières premières spécifiques, gamme limitée, dépendance à l’économie occidentale. Opportunités : prise de conscience écologique, clients prêts à payer plus, peu de concurrents dans le recyclé, lois sur la durabilité. Menaces : coût du textile et de l’énergie, inflation, concurrence accrue (océan rouge), changement climatique, contrefaçon.", s: "swot" },
  { th: "strat", q: "Présente les 5 forces de Porter.", r: "Intensité de la concurrence dans le secteur, menace des nouveaux entrants, menace des produits de substitution, pouvoir de négociation des clients, pouvoir de négociation des fournisseurs (+ l’État parfois en 6ᵉ force). Elles servent au diagnostic externe.", s: "porter" },
  ...Object.keys(SCHEMAS).map(k => ({ th: "schemas", q: "Refais de mémoire : " + SCHEMAS[k].t, r: SCHEMAS[k].how.join(" "), s: k })),
];
