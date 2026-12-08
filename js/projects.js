const PROJECTS = [
  {
    "id": "finance",
    "title": "Finance Agent",
    "category": "agents",
    "type": [
      "Financial document intelligence",
      "Analyse documentaire financière"
    ],
    "visual": "finance",
    "repo": "Financial_Agentic_System",
    "tags": [
      "FastAPI",
      "PDF evidence",
      "LangGraph"
    ],
    "summary": [
      "Ask a financial filing a question. Get the page, the table cells, and the calculation behind the answer.",
      "Interroger un rapport financier et retrouver la page, les cellules et le calcul derrière la réponse."
    ],
    "challenge": [
      "A plausible financial answer can use the wrong reporting period, unit, or denominator. Uploaded reports need evidence that a reader can inspect, and ambiguous questions need an explicit limit rather than a confident number.",
      "Une réponse plausible peut utiliser la mauvaise période, unité ou base de calcul. Les rapports importés exigent des preuves vérifiables ; les questions ambiguës doivent recevoir une limite explicite plutôt qu’un chiffre assuré."
    ],
    "approach": [
      "Built PDF text/table extraction with English OCR for scans, document/page/cell references, a Streamlit workspace, authenticated FastAPI, and a durable worker. Document reasoning checks periods, units, and proposed calculations. A separate LangGraph research path retains FinQA, graph/vector tools, and review checkpoints.",
      "Extraction de textes et tableaux PDF avec OCR anglais, références au document, à la page et aux cellules, interface Streamlit, FastAPI authentifié et worker persistant. Le raisonnement vérifie périodes, unités et calculs. Un parcours LangGraph distinct conserve FinQA, outils graphes/vecteurs et points de revue."
    ],
    "outcome": [
      "A filing-to-answer workspace that returns cited calculations or explains insufficient evidence. Checked-in tests cover period direction, units, source references, worker leases, and recovery after restart. Local deterministic reasoning can run without a model provider.",
      "Un espace qui transforme un rapport en calcul sourcé ou explique l’insuffisance des preuves. Les tests couvrent périodes, unités, références, baux des workers et reprise après redémarrage. Le raisonnement déterministe local fonctionne sans fournisseur de modèle."
    ],
    "scope": [
      "Answer quality across real uploaded filings is not yet measured. Historical FinQA scores use older configurations and scoring rules, so they are not current filing-quality results. Staging deployment, concurrent uploads, and recovery still require validation.",
      "La qualité sur des rapports réels importés reste à mesurer. Les anciens scores FinQA utilisent d’autres configurations et règles ; ils ne mesurent pas la qualité actuelle sur les rapports. Déploiement de test, imports concurrents et reprise restent à valider."
    ],
    "featured": true,
    "role": [
      "AI application engineering",
      "Ingénierie d’application IA"
    ],
    "status": [
      "Local application",
      "Application locale"
    ],
    "evidence": [
      "Cited calculations, with restart and stale-worker checks.",
      "Calculs sourcés, reprise et rejet des workers périmés testés."
    ],
    "contribution": [
      "PDF ingestion, page and cell provenance, checked numerical reasoning, and a persistent job workflow behind Streamlit and FastAPI.",
      "Ingestion PDF, provenance des pages et cellules, raisonnement numérique vérifié et tâches persistantes derrière Streamlit et FastAPI."
    ],
    "decision": [
      "Keep arithmetic and evidence checks deterministic. In a synthetic revenue example, 8 → 10 million is +25%; reversing the period is −20%. The reasoning checks reject reversed operands for the forward question rather than returning a plausible but wrong number.",
      "Garder calculs et vérification des preuves déterministes. Dans un exemple synthétique, 8 → 10 millions donne +25 %, et le sens inverse −20 %. Les contrôles rejettent des opérandes inversés pour la question initiale plutôt que de retourner un chiffre plausible mais faux."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/Financial_Agentic_System/blob/7567393faf3c90b751abec93aa3af0ca7172ab50/tests/test_document_reasoning.py",
    "sources": [
      {
        "label": [
          "Worker recovery checks",
          "Contrôles de reprise des workers"
        ],
        "url": "https://github.com/abdul-basit-ai/Financial_Agentic_System/blob/7567393faf3c90b751abec93aa3af0ca7172ab50/tests/test_worker_persistence.py"
      }
    ],
    "artifacts": [
      {
        "src": "images/projects/evidence/ledger-revenue.svg",
        "alt": [
          "Source-grounded illustration of a synthetic revenue change and its checked arithmetic.",
          "Illustration sourcée d’une variation de chiffre d’affaires synthétique et de son calcul vérifié."
        ],
        "caption": [
          "Illustration of the committed synthetic reasoning fixture, not a product screenshot or real-filing accuracy result.",
          "Illustration du test de raisonnement synthétique du dépôt, pas une capture du produit ni une mesure de précision sur des rapports réels."
        ]
      }
    ]
  },
  {
    "id": "voltforge",
    "title": "Circuit Design Agent",
    "category": "agents",
    "type": [
      "Agentic engineering",
      "Ingénierie agentique"
    ],
    "visual": "volt",
    "repo": "Circuit-Design-Agent",
    "tags": [
      "LangGraph",
      "SPICE",
      "OpenFOAM"
    ],
    "summary": [
      "From a design specification to a simulated power converter. AI coordinates. Physics does the calculations.",
      "D’une spécification à un convertisseur simulé. L’IA orchestre, la physique calcule."
    ],
    "challenge": [
      "Power converter design spans component selection, electrical behavior, control stability, and heat. Those steps need reproducible calculations and evidence, even when an AI agent coordinates the workflow.",
      "La conception d’un convertisseur relie composants, comportement électrique, stabilité et thermique. Chaque étape doit rester reproductible et fondée sur des calculs."
    ],
    "approach": [
      "Built a deterministic converter-design pipeline with optional LangGraph coordination: versioned electrical/thermal requirements, catalog parts, SPICE netlists, transient and range checks, feedback-loop analysis, and reduced or OpenFOAM heat-transfer simulation. Each requirement is tied to a verdict, margin, and evidence artifact.",
      "Un pipeline déterministe, avec orchestration LangGraph optionnelle : exigences électriques et thermiques versionnées, composants, netlists SPICE, simulations et balayages, analyse de stabilité et thermique simplifiée ou OpenFOAM. Chaque exigence est reliée à un verdict, une marge et une preuve."
    ],
    "outcome": [
      "Compared simulated efficiency with digitized published-board curves: 0.22 percentage-point mean absolute error across 17 matched buck loads, and 2.47 points across 10 buck–boost loads. CLI and Streamlit workflows export requirement verdicts, margins, and run evidence.",
      "Comparaison du rendement simulé aux courbes publiées numérisées : erreur absolue moyenne de 0,22 point sur 17 charges buck, et 2,47 points sur 10 charges buck-boost. La CLI et Streamlit exportent verdicts, marges et preuves de simulation."
    ],
    "scope": [
      "These comparisons use published measurements, not new hardware experiments. Boost hardware, thermal behavior, automatic part selection, and the full operating envelope remain unvalidated; the buck–boost discrepancy is unresolved.",
      "Ces comparaisons utilisent des mesures publiées, pas de nouveaux essais matériels. Le boost, la thermique, le choix automatique des pièces et toute la plage de fonctionnement restent à valider ; l’écart buck-boost reste à expliquer."
    ],
    "featured": true,
    "role": [
      "Engineering tools & agent orchestration",
      "Outils d’ingénierie et orchestration d’agents"
    ],
    "status": [
      "Simulation prototype",
      "Prototype de simulation"
    ],
    "evidence": [
      "0.22 pp efficiency error · 17 published buck-board load points.",
      "Erreur de rendement : 0,22 point · 17 points de charge publiés."
    ],
    "contribution": [
      "A requirements-to-report pipeline connecting component data, SPICE, control checks, thermal models, and optional LangGraph orchestration.",
      "Un pipeline des exigences au rapport : composants, SPICE, contrôles de stabilité, modèles thermiques et orchestration LangGraph optionnelle."
    ],
    "decision": [
      "Use the published board’s exact components to isolate simulation error from part selection. The buck comparison reports 0.22 pp mean absolute efficiency error; the buck–boost comparison is less accurate at 2.47 pp. Both use a fixed 12 V input, so neither establishes the full operating envelope.",
      "Utiliser les composants exacts des cartes publiées pour séparer erreur de simulation et choix des pièces. L’erreur absolue moyenne est de 0,22 point pour le buck, contre 2,47 points pour le buck-boost. Les deux utilisent une entrée fixe de 12 V ; cela ne valide pas toute la plage de fonctionnement."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/Circuit-Design-Agent/blob/a9cacf952a555d5cb406e01facba5626e50cd572/validation/error_report.md",
    "artifacts": [
      {
        "src": "images/projects/evidence/voltforge-buck.png",
        "alt": [
          "Simulation and published TI LM27402 buck-board efficiency curves across matched loads.",
          "Courbes de rendement simulé et publié de la carte buck TI LM27402 selon la charge."
        ],
        "caption": [
          "Repository validation plot: simulation versus digitized TI board measurements at 12 V input, using the reference components.",
          "Graphique de validation du dépôt : simulation et mesures TI numérisées, entrée 12 V et composants de référence."
        ]
      },
      {
        "src": "images/projects/evidence/voltforge-buck-boost.png",
        "alt": [
          "Simulation and published buck–boost efficiency curves showing the larger residual error.",
          "Courbes de rendement buck-boost simulé et publié, montrant un écart résiduel plus important."
        ],
        "caption": [
          "The companion buck–boost comparison exposes the larger error instead of hiding a weaker result.",
          "La comparaison buck-boost rend visible l’erreur plus grande au lieu de masquer un résultat moins favorable."
        ]
      }
    ]
  },
  {
    "id": "vision",
    "title": "When vision models don’t look",
    "titleFr": "Quand les modèles ne regardent pas",
    "category": "research",
    "type": [
      "Multimodal research",
      "Recherche multimodale"
    ],
    "visual": "vision",
    "repo": "Multimodal-fusion-remote-sensing",
    "tags": [
      "Qwen2.5-VL",
      "InternVL",
      "LoRA"
    ],
    "summary": [
      "Testing whether vision-language models actually use satellite imagery, or lean on the language around it.",
      "Les modèles utilisent-ils vraiment les images satellites, ou surtout le texte qui les accompagne ?"
    ],
    "challenge": [
      "Strong aggregate scores can hide a weak reliance on images. I investigated whether models use visual information when optical and SAR imagery are paired.",
      "De bons scores globaux peuvent masquer une faible utilisation des images. J’ai étudié ce phénomène sur des paires d’images optiques et SAR."
    ],
    "approach": [
      "Curated 19,995 remote-sensing examples, fine-tuned Qwen2.5-VL-7B and InternVL3.5-8B with LoRA, then examined modality importance, counterfactual swaps, attention, unimodal comparisons, and hidden-state probes.",
      "Création de 19 995 exemples, adaptation LoRA de Qwen2.5-VL-7B et InternVL3.5-8B, puis ablations, échanges contrefactuels, attention, comparaisons unimodales et sondes internes."
    ],
    "outcome": [
      "On the paired optical/SAR subset, removing both images barely changed the mean answer score, although individual answers could change when inputs were swapped. The work separates aggregate performance, response sensitivity, and decodable visual information instead of treating them as the same measurement.",
      "Sur le sous-ensemble optique/SAR, retirer les deux images change peu le score moyen, même si certaines réponses changent lors des permutations. Le travail distingue performance globale, sensibilité des réponses et information visuelle décodable."
    ],
    "scope": [
      "Findings apply to the documented models, paired tasks, and LoRA setup. The dataset uses record-level splits without enforced geographic or source-image separation. Small mean changes do not mean every answer ignores images.",
      "Ces observations concernent les modèles, tâches appariées et adaptations LoRA documentés. Les divisions se font par exemple, sans séparation géographique ou par image source imposée. Un faible changement moyen ne signifie pas que chaque réponse ignore les images."
    ],
    "role": [
      "IBISC · multimodal research",
      "IBISC · recherche multimodale"
    ],
    "status": [
      "Controlled model evaluation",
      "Évaluation contrôlée de modèles"
    ],
    "evidence": [
      "19,995 records · image-removal tests across two VLM families.",
      "19 995 exemples · tests sans images sur deux familles de VLM."
    ],
    "contribution": [
      "Remote-sensing dataset curation, LoRA fine-tuning, modality ablations, counterfactual input swaps, and representation analysis.",
      "Constitution du jeu de données, adaptation LoRA, ablations des modalités, permutations contrefactuelles et analyse des représentations."
    ],
    "decision": [
      "Evaluate reliance on images separately from task score. On 168 paired optical/SAR examples, Qwen v2 scores 0.4754 with full inputs and 0.4743 with blank images. Better task performance did not automatically establish stronger visual grounding.",
      "Évaluer l’utilisation des images séparément du score de tâche. Sur 168 exemples optiques/SAR appariés, Qwen v2 obtient 0,4754 avec les entrées complètes et 0,4743 avec des images vides. Un meilleur score ne prouve pas automatiquement un meilleur ancrage visuel."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/Multimodal-fusion-remote-sensing/blob/97715886f5584a59457c993ef5a28e60787c4e0b/outputs/ablation_qwen/v2/test1_summary.json",
    "artifacts": [
      {
        "src": "images/projects/evidence/vision-image-contribution.svg",
        "alt": [
          "Full-input minus blank-image token F1 across the documented paired VLM ablations.",
          "Différence de F1 entre entrées complètes et images vides dans les ablations VLM appariées."
        ],
        "caption": [
          "Figure built from committed evaluation summaries. Small mean changes do not imply that every individual response ignores the images.",
          "Figure fondée sur les résumés d’évaluation du dépôt. Un faible écart moyen ne signifie pas que chaque réponse ignore les images."
        ]
      }
    ],
    "featured": true
  },
  {
    "id": "apple-picking",
    "title": "Robot imitation learning",
    "titleFr": "Apprentissage par imitation robotique",
    "category": "robotics",
    "type": [
      "Imitation learning · robotics",
      "Apprentissage par imitation · robotique"
    ],
    "visual": "robotics",
    "repo": "Robotic-Arm-Imitation-Learning",
    "recent": true,
    "tags": [
      "LeRobot",
      "SmolVLA / ACT",
      "Robot control"
    ],
    "summary": [
      "From hand-guided demonstrations to a learned apple pick, with policy comparisons and explicit hardware limits.",
      "Des démonstrations guidées à la cueillette apprise, avec comparaison des politiques et limites matérielles explicites."
    ],
    "challenge": [
      "Teach a suction-equipped MechArm to pick apples from camera observations. Data timing, calibration, and action replanning must work together; a good replay score alone does not establish a successful physical pick.",
      "Apprendre à un MechArm à aspiration à cueillir des pommes à partir d’images. Synchronisation, calibration et replanification doivent fonctionner ensemble ; un bon score de rejeu ne prouve pas une prise physique réussie."
    ],
    "approach": [
      "The team’s V4 study aligns action labels eight frames ahead and compares SmolVLA, ACT, and Diffusion Policy on 72 demonstrations: 57 for training and 15 held out. The public implementation includes calibration, action chunking, replay evaluation, and a scored-arm-trial protocol.",
      "L’étude V4 de l’équipe décale les commandes de huit images et compare SmolVLA, ACT et Diffusion Policy sur 72 démonstrations : 57 pour l’entraînement et 15 exclues. Le code public couvre calibration, séquences d’actions, évaluation par rejeu et protocole d’essais matériels notés."
    ],
    "outcome": [
      "The team’s held-out replay comparison reports joint errors of 1.16° for SmolVLA, 1.68° for ACT, and 1.99° for Diffusion Policy. Public footage shows approach, suction contact, and apple detachment. My earlier inspection and offline-assistance work is kept distinct from these team results.",
      "La comparaison par rejeu de l’équipe rapporte des erreurs articulaires de 1,16° pour SmolVLA, 1,68° pour ACT et 1,99° pour Diffusion Policy. La vidéo publique montre approche, contact et détachement de la pomme. Mon travail antérieur d’inspection et d’assistance reste distinct de ces résultats d’équipe."
    ],
    "scope": [
      "No scored hardware success rate is available. Cup-tip error comes from robot forward kinematics, not external tracking. Policies can repeat demonstrated paths when apples move. Training data and weights are private, so the public repository alone does not support full training reproduction.",
      "Aucun taux de réussite matériel noté n’est disponible. L’erreur de ventouse vient de la cinématique du robot, pas d’un suivi externe. Les politiques peuvent répéter les trajectoires apprises quand les pommes bougent. Données et poids sont privés ; le dépôt public ne suffit pas à reproduire tout l’entraînement."
    ],
    "featured": true,
    "role": [
      "Team robotics project",
      "Projet robotique en équipe"
    ],
    "status": [
      "Hardware demo · replay evaluation",
      "Démo matérielle · évaluation par rejeu"
    ],
    "evidence": [
      "Team comparison: three policies, 15 held-out demonstrations.",
      "Comparaison en équipe : trois politiques, 15 démonstrations exclues."
    ],
    "contribution": [
      "My documented work covers demonstration inspection, action/state timing checks, ACT training tooling, and offline pick assistance. The newer V4 policy training and comparison are team results.",
      "Mon travail documenté couvre l’inspection des démonstrations, le timing commandes/états, les outils ACT et l’assistance hors ligne. L’entraînement et la comparaison V4 plus récents sont des résultats d’équipe."
    ],
    "decision": [
      "Separate policy replay from hardware evaluation. SmolVLA’s 1.16° mean joint error and 6.4 mm model-based cup-tip error near grasp describe held-out recordings; accelerated footage shows a physical pick, while the scored hardware-trial ledger has no recorded attempts.",
      "Séparer rejeu des politiques et évaluation matérielle. L’erreur articulaire moyenne de 1,16° et l’erreur calculée de 6,4 mm à la ventouse pour SmolVLA concernent des enregistrements exclus. Une vidéo accélérée montre une prise physique, mais aucun essai noté n’est enregistré dans le registre matériel."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/Robotic-Arm-Imitation-Learning/blob/67d3d7d72b770130b0710f5d84820cff9dcc0040/apple_il/results/v4/summary.csv",
    "sources": [
      {
        "label": [
          "Hardware trial protocol",
          "Protocole des essais matériels"
        ],
        "url": "https://github.com/abdul-basit-ai/Robotic-Arm-Imitation-Learning/blob/67d3d7d72b770130b0710f5d84820cff9dcc0040/apple_il/ARM_TRIALS.md"
      },
      {
        "label": [
          "Physical pick recording · accelerated",
          "Vidéo de prise physique · accélérée"
        ],
        "url": "https://github.com/abdul-basit-ai/Robotic-Arm-Imitation-Learning/blob/67d3d7d72b770130b0710f5d84820cff9dcc0040/media/policy_rollout.gif"
      }
    ],
    "artifacts": [
      {
        "src": "images/projects/evidence/robotics-heldout.png",
        "alt": [
          "Team V4 held-out replay comparison of SmolVLA, ACT, and Diffusion Policy.",
          "Comparaison V4 par rejeu de SmolVLA, ACT et Diffusion Policy réalisée en équipe."
        ],
        "caption": [
          "Team V4 result on 15 held-out demonstrations. Replay errors are not a physical picking success rate.",
          "Résultat V4 d’équipe sur 15 démonstrations exclues. Les erreurs de rejeu ne sont pas un taux de réussite de cueillette physique."
        ]
      }
    ]
  },
  {
    "id": "rna-binding",
    "title": "RNA–protein binding",
    "titleFr": "Liaison ARN–protéine",
    "category": "research",
    "type": [
      "Structure-aware learning",
      "Apprentissage structurel"
    ],
    "visual": "bio",
    "repo": "AI-Bio-Hackathon",
    "recent": true,
    "tags": [
      "PyTorch",
      "GraphSAGE",
      "Leakage audits"
    ],
    "summary": [
      "Turning folded RNA into graphs—and testing whether the model generalizes beyond familiar sequences.",
      "Transformer l’ARN replié en graphes et tester si le modèle généralise au-delà des séquences familières."
    ],
    "challenge": [
      "Predict RNA–protein interaction assay scores without letting similar sequences leak across evaluation splits. Test whether structure-aware learning, external information, or foundation models help on unfamiliar sequence neighbourhoods.",
      "Prédire les scores expérimentaux d’interaction ARN–protéine sans fuite de séquences similaires entre partitions. Tester l’apport de la structure, d’informations externes et de modèles préentraînés sur des voisinages de séquences inconnus."
    ],
    "approach": [
      "Audited 25,063 measurements across 9,850 RNA sequences and three proteins, froze five split protocols, and compared classical, neural, graph, and foundation-model baselines. GraphSAGE represents nucleotides with backbone/base-pair edges; three-seed runs and locked evaluation keep comparisons traceable.",
      "Audit de 25 063 mesures sur 9 850 séquences et trois protéines, cinq protocoles de partition figés, comparaison de modèles classiques, neuronaux, graphes et préentraînés. GraphSAGE représente nucléotides et liaisons ; trois graines et une évaluation verrouillée rendent les comparaisons traçables."
    ],
    "outcome": [
      "The locked graph baseline reports 0.407 macro per-protein Spearman on held-out sequence neighbourhoods, compared with 0.377 for ExtraTrees. The project includes leakage audits, uncertainty analysis, and a public walkthrough of what did and did not generalize.",
      "La référence graphe verrouillée rapporte une corrélation de Spearman macro de 0,407 sur des voisinages exclus, contre 0,377 pour ExtraTrees. Le projet fournit audits de fuite, analyse d’incertitude et présentation de ce qui généralise ou non."
    ],
    "scope": [
      "The target is an in-cell repression assay, not direct physical affinity. Held-out sequence neighbourhoods are not held-out RNA folds. Later crystal-template GNN_prior results are post-hoc, after baseline test results were known; they are not a fresh locked comparison.",
      "La cible est un test de répression cellulaire, pas une affinité physique directe. Exclure des voisinages de séquences n’exclut pas les structures ARN. Les résultats ultérieurs GNN_prior sont post-hoc, après connaissance du test initial ; ils ne sont pas une nouvelle comparaison verrouillée."
    ],
    "walkthrough": "https://youtu.be/UTiiLsoFF9Q",
    "role": [
      "AI/Bio hackathon research",
      "Recherche au hackathon IA/Bio"
    ],
    "status": [
      "Leakage-audited research",
      "Recherche avec audit des fuites"
    ],
    "evidence": [
      "0.407 vs 0.377 Spearman · held-out sequence neighbourhoods.",
      "Spearman : 0,407 contre 0,377 · voisinages de séquences exclus."
    ],
    "contribution": [
      "Dataset and split audits, structure-aware GraphSAGE modelling, baseline comparisons, and uncertainty analysis across three RNA-binding proteins.",
      "Audit des données et partitions, GraphSAGE structurel, comparaison des références et analyse d’incertitude pour trois protéines liant l’ARN."
    ],
    "decision": [
      "Make the evaluation split part of the research question. Similar sequences can make random splits look easier, so the main comparison holds out sequence neighbourhoods and keeps the later crystal-template experiments separate.",
      "Faire du découpage une partie de la question scientifique. Des séquences proches rendent les partitions aléatoires plus faciles ; la comparaison principale exclut des voisinages et sépare les expériences ultérieures avec structures cristallines."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/AI-Bio-Hackathon/blob/c49f18a84f986a78974c4d699870dee290b97435/MODEL/RESULTS/model_family_comparison.md",
    "artifacts": [
      {
        "src": "images/projects/evidence/rna-results.png",
        "alt": [
          "Committed RNA model comparison and evaluation figures.",
          "Figures du dépôt comparant les modèles ARN et leur évaluation."
        ],
        "caption": [
          "Research figure from the project. The primary locked comparison is 0.407 versus 0.377 macro per-protein Spearman on 3,434 held-out measurements; later GNN_prior results are post-hoc.",
          "Figure de recherche du projet. La comparaison principale verrouillée est de 0,407 contre 0,377 en Spearman macro par protéine sur 3 434 mesures exclues ; les résultats GNN_prior ultérieurs sont post-hoc."
        ]
      }
    ],
    "featured": true
  },
  {
    "id": "ai-security",
    "title": "AI security experiments",
    "titleFr": "Expériences de sécurité IA",
    "category": "research",
    "type": [
      "Watermarks · model identity · unlearning",
      "Filigranes · identité des modèles · désapprentissage"
    ],
    "visual": "security",
    "repo": "Meta-AI-Hackathon",
    "tags": [
      "PyTorch",
      "Model evaluation",
      "Reproducibility"
    ],
    "role": [
      "Team project · European AI Championship",
      "Projet d’équipe · European AI Championship"
    ],
    "status": [
      "Hackathon research",
      "Recherche en hackathon"
    ],
    "summary": [
      "Locate invisible watermarks, compare model endpoints, and reproduce an unlearning checkpoint with inspectable evidence.",
      "Localiser des filigranes invisibles, comparer des modèles et reproduire un checkpoint de désapprentissage avec des preuves vérifiables."
    ],
    "evidence": [
      "0.619 watermark IoU · 102-image development holdout.",
      "IoU filigranes : 0,619 · 102 images de développement exclues."
    ],
    "contribution": [
      "Team experiments span watermark-mask prediction, response-distribution comparisons for 33 endpoints, and adaptive classifier refitting for machine unlearning.",
      "Les expériences d’équipe couvrent masques de filigranes, comparaison des distributions de réponses de 33 endpoints et réajustement adaptatif du classifieur pour le désapprentissage."
    ],
    "challenge": [
      "Infer hidden properties of AI systems: which image pixels carry a watermark, which endpoints may serve the same model, and how a classifier behaves after a requested data removal.",
      "Inférer des propriétés cachées : pixels filigranés, endpoints pouvant servir le même modèle et comportement d’un classifieur après une demande de suppression de données."
    ],
    "approach": [
      "Train method-specific watermark predictors; compare repeated responses using character-bigram MMD and clustering; refit a ViT classifier using targets mixed from clean and occluded views. Preserve prediction snapshots, evaluation records, and checkpoint hashes.",
      "Entraîner des prédicteurs de filigranes par méthode ; comparer des réponses répétées par MMD sur bigrammes et clustering ; réajuster un classifieur ViT avec des cibles issues de vues propres et masquées. Conserver prédictions, évaluations et empreintes des checkpoints."
    ],
    "decision": [
      "Keep development selection, public scoring, and exact checkpoint replay as separate evidence. A matching checkpoint hash establishes reproduction of that artifact; it does not establish complete forgetting or validated family identities.",
      "Séparer sélection en développement, score public et rejeu exact du checkpoint. Une empreinte identique prouve la reproduction de cet artefact, pas un oubli complet ni l’identité validée des familles."
    ],
    "outcome": [
      "The watermark candidate mix reports 0.619 mean IoU on 102 development holdout images used for selection. The archived unlearning submission has a 0.1766 public-split score, and CPU recovery and an A100 rerun reproduce its checkpoint hash. Model-identity reference validation reports 0.721 MCC on 36 labelled pairs.",
      "Le mélange de candidats atteint 0,619 d’IoU moyenne sur 102 images de développement utilisées pour la sélection. La soumission de désapprentissage archivée obtient 0,1766 sur le split public ; récupération CPU et réexécution A100 reproduisent son empreinte. La validation de référence de l’identité rapporte un MCC de 0,721 sur 36 paires étiquetées."
    ],
    "scope": [
      "The watermark holdout was used to choose candidates, so it is not an untouched final test. Model families were forced into five clusters without independent family labels. Public unlearning scores and artifact reproduction do not prove complete removal of training influence. Results belong to the team project.",
      "Le holdout des filigranes sert au choix des candidats : ce n’est pas un test final intact. Cinq familles sont imposées sans labels indépendants. Scores publics et reproduction des artefacts ne prouvent pas la suppression complète de l’influence des données. Les résultats appartiennent au projet d’équipe."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/Meta-AI-Hackathon/blob/affd45d14a45a8e328b402fe225accaefe596bfa/watermark_localisation/README.md",
    "sources": [
      {
        "label": [
          "Checkpoint verification record",
          "Vérification du checkpoint"
        ],
        "url": "https://github.com/abdul-basit-ai/Meta-AI-Hackathon/blob/affd45d14a45a8e328b402fe225accaefe596bfa/unlearning/docs/verification_3905.json"
      }
    ],
    "artifacts": [
      {
        "src": "images/projects/evidence/security-watermarks.svg",
        "alt": [
          "Recorded watermark-localisation candidate scores on the development holdout.",
          "Scores enregistrés des candidats de localisation de filigranes sur le holdout de développement."
        ],
        "caption": [
          "Repository figure showing candidate-selection results. The 102 development holdout images were used to select the final mix.",
          "Figure du dépôt présentant les résultats de sélection. Les 102 images de développement ont servi à choisir le mélange final."
        ]
      }
    ],
    "featured": true
  },
  {
    "id": "playora",
    "title": "Playora",
    "category": "interfaces",
    "type": [
      "Accessible gaming",
      "Jeu accessible"
    ],
    "visual": "playora",
    "repo": "CODEX-Hackathon-2026",
    "tags": [
      "React",
      "Voice AI",
      "Game state"
    ],
    "summary": [
      "A voice-first game library designed around blind and low-vision play. Five games, one accessible companion.",
      "Une ludothèque vocale pour les personnes aveugles et malvoyantes. Cinq jeux, un compagnon accessible."
    ],
    "challenge": [
      "A useful gaming companion must understand turns, legal actions, and what information a player is allowed to know. Reading interface text aloud is only part of the problem.",
      "Un compagnon de jeu doit comprendre les tours, les actions légales et les informations accessibles au joueur. Lire l’interface à voix haute ne suffit pas."
    ],
    "approach": [
      "Integrated Chess, Loups-Garous, Ludo, The Intercept, and Tic-Tac-Toe with shared voice routing and narration. Spoken or typed intent reaches validated game actions; the game rules remain authoritative. The interface also supports visual play.",
      "Cinq jeux réunis autour de commandes vocales et d’une narration partagées. Les intentions vocales ou écrites passent par les règles du jeu, avec une interface visuelle complémentaire."
    ],
    "outcome": [
      "A playable browser prototype with five distinct interaction models, local saves for browser games, and player-scoped guidance for Loups-Garous. The original hackathon work is listed as an OpenAI DevDay top 4 finalist in my CV.",
      "Un prototype jouable dans le navigateur, avec sauvegardes locales et guidage adapté au joueur. Le projet initial figure parmi les quatre finalistes OpenAI DevDay dans mon CV."
    ],
    "scope": [
      "Rule checks and simulated voice transport do not establish live microphone recognition or usability with blind and low-vision players. Provider audio needs hands-on validation, and server-managed game sessions remain process-local.",
      "Les tests des règles et du transport vocal simulé ne valident ni la reconnaissance au microphone ni l’usage par des personnes aveugles ou malvoyantes. L’audio fournisseur demande des essais réels ; les sessions serveur restent en mémoire de processus."
    ],
    "role": [
      "Hackathon · game integration",
      "Hackathon · intégration de jeux"
    ],
    "status": [
      "Playable browser prototype",
      "Prototype jouable dans le navigateur"
    ],
    "evidence": [
      "Five games · shared voice routing and rule-validated actions.",
      "Cinq jeux · commandes vocales partagées et actions validées."
    ],
    "contribution": [
      "Shared React shell, game integration, voice routing, and player-scoped narration. Existing game libraries and upstream work are credited in the repository.",
      "Interface React commune, intégration des jeux, commandes vocales et narration adaptée au joueur. Les bibliothèques et travaux antérieurs sont crédités dans le dépôt."
    ],
    "decision": [
      "The game engine remains authoritative: spoken intent proposes an action, then the rules accept or reject it. This keeps model-generated guidance from bypassing legal moves or revealing another player’s hidden information.",
      "Le moteur reste l’autorité : l’intention vocale propose une action, puis les règles l’acceptent ou la rejettent. Le guidage généré ne doit ni contourner les coups légaux ni révéler les informations cachées d’un autre joueur."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/CODEX-Hackathon-2026/blob/e393aa9b9e2526188ee93d8e5b1c455a4dc7f06e/GAME/qa/playthroughs.test.ts",
    "artifacts": [
      {
        "src": "images/projects/evidence/playora-chess.png",
        "alt": [
          "Actual Playora browser interface showing the integrated chess game.",
          "Véritable interface navigateur de Playora montrant le jeu d’échecs intégré."
        ],
        "caption": [
          "Interface capture committed in the project’s QA assets. It demonstrates the browser UI, not validated microphone recognition or accessibility-user outcomes.",
          "Capture d’interface conservée dans les ressources QA du projet. Elle montre l’interface, pas une validation du microphone ou des résultats d’usage en accessibilité."
        ]
      }
    ],
    "featured": false
  },
  {
    "id": "mo",
    "title": "Mo",
    "category": "agents",
    "type": [
      "Preventive-care evidence",
      "Preuves pour la prévention"
    ],
    "visual": "care",
    "repo": "Aws-Alan-Qovery-Hackathon---Doctineers",
    "recent": true,
    "tags": [
      "FastAPI",
      "PDF provenance",
      "Review workflows"
    ],
    "summary": [
      "Scattered medical PDFs become source-linked evidence and a review workflow, tested on synthetic records.",
      "Des PDF médicaux dispersés aux preuves sourcées et à un parcours de revue testé sur des dossiers synthétiques."
    ],
    "challenge": [
      "Findings spread across documents are hard to review when a value loses its page, date, unit, or original quotation. Preventive-care flags need a route back to the source and a clear human review step.",
      "Les observations dispersées deviennent difficiles à revoir si un chiffre perd sa page, sa date, son unité ou sa citation. Les alertes de prévention demandent un lien vers la source et une étape de revue humaine."
    ],
    "approach": [
      "Built PDF extraction into a source-linked timeline, deterministic DXA and FIB-4 review flags, a review inbox, redacted evidence bundles, and owned follow-ups. FastAPI and SQLite keep patient accounts separate; optional model chat is distinct from extraction and rule calculations. Built with Doctineers for the AWS/Alan/Qovery hackathon.",
      "Extraction PDF vers une chronologie sourcée, alertes déterministes DXA et FIB-4, boîte de revue, dossiers expurgés et suivis attribués. FastAPI et SQLite séparent les comptes ; le chat optionnel reste distinct de l’extraction et des règles. Projet Doctineers pour le hackathon AWS/Alan/Qovery."
    ],
    "outcome": [
      "The documented synthetic fixture checks cover 20 French PDFs, 45 structured observations with matching source quotes, account isolation, and redacted follow-ups. The prototype connects report upload to an inspectable review and reply workflow.",
      "Les exemples synthétiques documentés couvrent 20 PDF français, 45 observations structurées avec citations correspondantes, isolation des comptes et suivis expurgés. Le prototype relie import du rapport, revue vérifiable et réponse."
    ],
    "scope": [
      "Validation uses synthetic PDFs with selectable text. Scanned pages are flagged for OCR, but this extractor does not perform it. Clinical accuracy, outcomes, and broad guideline coverage are unmeasured; reviewer roles are self-selected. Event hosting was temporary.",
      "La validation utilise des PDF synthétiques avec texte sélectionnable. Les pages scannées sont signalées, mais cet extracteur ne fait pas d’OCR. Précision et résultats cliniques, ainsi que couverture des recommandations, restent non mesurés ; les rôles sont autodéclarés. L’hébergement était temporaire."
    ],
    "role": [
      "Team project · Doctineers",
      "Projet d’équipe · Doctineers"
    ],
    "status": [
      "Synthetic-document prototype",
      "Prototype sur documents synthétiques"
    ],
    "evidence": [
      "20 synthetic French PDFs · 45 source-checked observations.",
      "20 PDF français synthétiques · 45 observations vérifiées à la source."
    ],
    "contribution": [
      "The team project connects source-linked PDF extraction, deterministic review flags, account isolation, and redacted follow-ups.",
      "Le projet d’équipe relie extraction PDF sourcée, alertes déterministes, isolation des comptes et suivis expurgés."
    ],
    "decision": [
      "Keep quoted report findings separate from patient answers and optional model chat. Preserve the source page, date, and unit, and redact supporting material before sharing a follow-up.",
      "Séparer les observations citées des réponses du patient et du chat optionnel. Conserver page, date et unité, puis expurger les preuves avant de partager un suivi."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/Aws-Alan-Qovery-Hackathon---Doctineers/blob/de6dadcad008e5535c82c4beeb271b12a8d6cd70/docs/extraction-validation.md",
    "featured": false
  },
  {
    "id": "feedintel",
    "title": "FeedIntel",
    "category": "agents",
    "type": [
      "Social video intelligence",
      "Analyse de vidéos sociales"
    ],
    "visual": "feed",
    "repo": "Hackathon-FEED-AI",
    "tags": [
      "TanStack",
      "Evidence-linked AI",
      "Node.js"
    ],
    "summary": [
      "From social video evidence to competitor comparisons, calculated KPIs, and structured reports.",
      "Des sources vidéo aux comparaisons concurrentielles, indicateurs calculés et rapports structurés."
    ],
    "challenge": [
      "Social analysis needs a clear boundary between calculated metrics, model interpretation, and the actual evidence available in a bounded sample.",
      "L’analyse sociale doit distinguer les indicateurs calculés, l’interprétation du modèle et les preuves disponibles dans un échantillon limité."
    ],
    "approach": [
      "Implemented Competitor Spy and Trend Detector workflows: retrieve videos, normalize and deduplicate records, calculate KPIs, validate structured AI interpretations against evidence IDs, and save reports and history. Provider selection supports OpenAI, Claude, or a Lovable bridge.",
      "Deux parcours : comparaison concurrentielle et détection thématique. Collecte, normalisation, déduplication, calcul des indicateurs, validation des références et sauvegarde des rapports. Plusieurs fournisseurs IA sont pris en charge."
    ],
    "outcome": [
      "Both report paths pass a documented local HTTP smoke test using fictional six-video samples, evidence-linked insights, and reopening by saved ID. The workspace connects evidence cards, calculated charts, print/PDF reports, and analysis history.",
      "Les deux parcours passent un test HTTP local documenté : échantillons fictifs de six vidéos, observations sourcées et réouverture par identifiant. L’espace relie sources, graphiques calculés, rapports imprimables/PDF et historique."
    ],
    "scope": [
      "The sample comes from caption/transcript search, not an exhaustive brand audit. Offline flow is verified with fixtures; the complete live-provider journey from search to saved browser report remains unverified.",
      "L’échantillon repose sur la recherche dans les légendes et transcriptions, pas sur un audit exhaustif. Le parcours hors ligne est vérifié sur des exemples ; le parcours complet avec services réels reste à valider."
    ],
    "role": [
      "Evidence-linked AI application",
      "Application IA avec preuves liées"
    ],
    "status": [
      "Fixture-verified prototype",
      "Prototype vérifié sur exemples fictifs"
    ],
    "evidence": [
      "Two report workflows · save, reopen, and history fixture checks.",
      "Deux parcours de rapport · sauvegarde, réouverture et historique testés."
    ],
    "contribution": [
      "Retrieval, record normalization, calculated metrics, structured model output, evidence-reference checks, and saved reports.",
      "Collecte, normalisation, indicateurs calculés, sortie structurée du modèle, vérification des références et sauvegarde des rapports."
    ],
    "decision": [
      "Keep missing totals unknown, and reject references to clips outside the retrieved sample. Checking that a cited clip exists makes the report traceable; it does not prove that the interpretation is factually correct.",
      "Laisser inconnus les totaux manquants et rejeter les références hors de l’échantillon collecté. Vérifier l’existence d’un clip cité rend le rapport traçable, sans prouver la vérité de l’interprétation."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/Hackathon-FEED-AI/blob/e27cea216c3abbb2945ba4a2e779f6fd8ce66964/scripts/smoke.mjs",
    "featured": false
  },
  {
    "id": "spatialforge",
    "title": "SpatialForge",
    "category": "interfaces",
    "type": [
      "Spatial interaction",
      "Interaction spatiale"
    ],
    "visual": "spatial",
    "repo": "spatialforge-ai",
    "tags": [
      "Three.js",
      "Hand tracking",
      "Voice guidance"
    ],
    "summary": [
      "From CAD and instructions to an editable assembly lesson, with virtual checks and guidance a manager can improve.",
      "Transformer CAO et instructions en leçon de montage éditable, avec contrôles virtuels et guidage révisable."
    ],
    "challenge": [
      "A CAD model shows what fits; a manual explains the procedure. A technician still has to connect step order, orientation, and tools while handling parts. Training needs a lesson that can be inspected and revised.",
      "La CAO montre l’assemblage ; le manuel décrit la procédure. Le technicien doit encore relier ordre, orientation et outils en manipulant les pièces. La formation exige une leçon vérifiable et révisable."
    ],
    "approach": [
      "Built Studio for browser-worker CAD imports, draft compilation, scenario editing, validation, and versioned publication. A shared assembly engine checks virtual poses, prerequisites, and tool evidence in 3D or camera AR. Recorded errors can feed a Critic proposal that waits for manager approval.",
      "Studio importe la CAO dans un worker navigateur, compile un brouillon, permet l’édition, puis valide et publie des versions. Un moteur commun vérifie poses, prérequis et preuves d’outils en 3D ou RA caméra. Les erreurs enregistrées alimentent des propositions soumises au responsable."
    ],
    "outcome": [
      "Five built-in lessons, an 18-solid CAD authoring sample, and 38 documented deterministic engine tests. The project connects authoring, hands-on virtual training, and manager-reviewed guidance, with built-in lessons usable without cloud credentials.",
      "Cinq leçons intégrées, un exemple CAO de 18 solides et 38 tests déterministes documentés. Le projet relie création, entraînement virtuel et révision du guidage ; les leçons intégrées fonctionnent sans identifiants cloud."
    ],
    "scope": [
      "Virtual checks do not measure physical torque or hidden assembly state. WebXR depends on device/browser support, with a screen-locked fallback; vision checks are advisory. Seeded correction rates are demo data, and real-cohort pilot results remain to be measured.",
      "Les contrôles virtuels ne mesurent ni couple réel ni état interne du montage. WebXR dépend du navigateur et de l’appareil, avec repli lié à l’écran ; la vision reste consultative. Les taux simulés sont des données de démonstration ; le pilote réel reste à mesurer."
    ],
    "role": [
      "Spatial training & deterministic checks",
      "Formation spatiale et contrôles déterministes"
    ],
    "status": [
      "Browser training prototype",
      "Prototype de formation dans le navigateur"
    ],
    "evidence": [
      "Five local lessons · virtual checks and manager-reviewed guidance.",
      "Cinq leçons locales · contrôles virtuels et guidage révisé."
    ],
    "contribution": [
      "Deterministic assembly-engine implementation: pose checks, prerequisites, tool evidence, and completion rules, within a broader CAD-authoring and training workflow.",
      "Implémentation du moteur déterministe : poses, prérequis, preuves d’outils et règles de fin, dans un parcours plus large de création CAO et de formation."
    ],
    "decision": [
      "Keep training checks deterministic and proposed guidance changes subject to manager approval. A completed virtual step is evidence of an interaction in the simulator, not proof of correct torque or physical assembly.",
      "Garder les contrôles déterministes et soumettre les changements de guidage au responsable. Une étape virtuelle terminée prouve une interaction dans le simulateur, pas un couple correct ou un montage physique réussi."
    ],
    "evidenceUrl": "https://github.com/abdul-basit-ai/spatialforge-ai/blob/9223afc44bec4fb3861dc8000422259c0e5b760a/tests/forge/engine.test.ts",
    "featured": false
  }
];
const ARCHIVE = [
  [
    "Transformer from scratch",
    "Transformer_From_Scratch"
  ],
  [
    "Vision Transformer in PyTorch",
    "Vision_Transformer_VIT_using_PYTORCH"
  ],
  [
    "PaliGemma-style VLM from scratch",
    "Multimodal_Vision_Language_Model-from-SCRATCH"
  ],
  [
    "LLaMA 2 from scratch",
    "LLaMa2-from-Scratch"
  ],
  [
    "Mistral 7B · QLoRA fine-tuning",
    "Mistral-7B_Q-Lora-Finetuning"
  ],
  [
    "LLM alignment · PPO & DPO",
    "LLM_Allignment_RLHF_PPO_DPO"
  ],
  [
    "JAX for language models",
    "JAX_for_LLMs"
  ],
  [
    "GAN augmentation & style transfer",
    "GAN-Based-Data-Augmentation-Style-Transfer-"
  ],
  [
    "3D reconstruction · research review",
    "3D-Reconstruction-of-Scenes-from-2-D-Images-Review-"
  ],
  [
    "Plant disease detection & robotics",
    "AI-BASED-PLANT-MONITORING-SYSTEM-FOR-IDENTIFICATION-OF-DISEASES-USING-CDPR--ROBOT"
  ],
  [
    "Multivariate time-series experiments",
    "Multivariate_TimeSeries_Projects"
  ],
  [
    "Salome shopping",
    "salome-shopping"
  ]
];

ARCHIVE.push(...[["Text-guided video segment search · CLIP / FAISS / MiniLongVU", "Text-Guided-Video-Segment-Search"], ["Learning Arithmetic Operations Using Small-LLM With Reinforcement Learning", "https://drive.google.com/file/d/1JbpeV45Io5IMmo0qYKSirM0mBkdb5ywK/view?usp=sharing"], ["Event Cameras", "https://drive.google.com/file/d/1bFuA3TWeyZ_KRN4FQ_nAXdh9kpqAkSZy/view?usp=sharing"], ["Extended Reality – Towers of Hanoi", "https://drive.google.com/file/d/1Vehugvzvau7yUOpUkO5un_y3kr6BEZ2F/view?usp=sharing"], ["Continual Learning for Multi-Image Classification", "https://drive.google.com/file/d/1lzg1l-slupE-8bAPgTY7fRiQzg1H4upy/view?usp=sharing"], ["GAN vs VAE", "https://drive.google.com/file/d/1RoyxWfZkmpQvm0LbT285DxwZ1pCPhsjC/view?usp=sharing"]]);

ARCHIVE.push(["Graph learning for network anomaly detection \u00b7 Orange", "https://drive.google.com/file/d/1e9IQRd-5p9qpItNWWbcWwtw6fYggAEKN/view?usp=sharing"]);
ARCHIVE.push(["Retrieval-augmented generation with LangChain", "RAG-with-langchain"]);
ARCHIVE.push(["Circuit Design Agent / PySpice–OpenFOAM · technical report", "https://drive.google.com/file/d/1ni5R_GQEHTGwS3s5hsOFTjS3VWK2OwIO/view?usp=sharing"]);
