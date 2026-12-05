const PROJECTS = [
  {
    "id": "apple-picking",
    "title": "Selective apple picking",
    "titleFr": "Cueillir la bonne pomme",
    "category": "robotics",
    "type": [
      "Imitation learning · robotics",
      "Apprentissage par imitation · robotique"
    ],
    "visual": "robotics",
    "repo": "Physical-AI-Robotics-Hackathon",
    "recent": true,
    "tags": [
      "LeRobot",
      "ACT",
      "Robot control"
    ],
    "summary": [
      "Teaching a robot to pick apples, then inspecting its actions and checking whether the pick actually held.",
      "Apprendre à un robot à cueillir des pommes, inspecter ses actions et vérifier si la prise a tenu."
    ],
    "challenge": [
      "Pick apples while leaving pears and oranges alone. A learned policy can stall short of contact; replaying its actions is not enough to establish a successful suction pick.",
      "Cueillir les pommes en laissant poires et oranges. Une politique apprise peut s’arrêter avant le contact ; rejouer ses actions ne prouve pas une prise par aspiration réussie."
    ],
    "approach": [
      "Built demonstration-data inspection and action/state timing checks, a LeRobot ACT training wrapper, and a pick-assist state machine: approach, seal, retreat, confirm, then bounded retry. The project targets a MechArm with suction and a fixed camera at the 3–4 December Benelux Robotics Hackathon.",
      "Inspection des démonstrations, vérification du décalage commandes/états, entraînement ACT avec LeRobot et assistance : approcher, sceller, retirer, confirmer, puis réessayer avec une limite. Le projet cible un MechArm à aspiration et caméra fixe au hackathon Benelux des 3–4 décembre."
    ],
    "outcome": [
      "Inspected 50 practice episodes and 11,939 frames; a short ACT smoke run saved a checkpoint. Later offline recordings exercise approach and pick confirmation, including successful-pick and simulated-miss cases. The work makes timing and failure checks visible instead of assuming a policy succeeded.",
      "Inspection de 50 épisodes et 11 939 images ; un court essai ACT a enregistré un checkpoint. Des enregistrements hors ligne testent ensuite approche et confirmation, avec prises réussies et échecs simulés. Le travail rend visibles délais et échecs plutôt que de présumer le succès."
    ],
    "scope": [
      "End-to-end apple-picking performance has not been measured on the robot. Pick-assist is offline-tested only and misses some simulated failures; image-space contact is not depth contact. The public wrapper references refinement files absent from the committed tree.",
      "La réussite de cueillette de bout en bout n’a pas été mesurée sur le robot. L’assistance est testée hors ligne et manque certains échecs simulés ; le contact dans l’image ne prouve pas la profondeur. Des fichiers de raffinement référencés ne figurent pas dans le dépôt."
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
    "walkthrough": "https://youtu.be/UTiiLsoFF9Q"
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
      "Synthetic documents do not establish clinical accuracy, general OCR quality, or comprehensive guideline coverage. Reviewer identity is not professionally verified. Event hosting was temporary, so the repository is linked without claiming an active live demo.",
      "Les documents synthétiques ne valident ni précision clinique, ni OCR général, ni couverture complète des recommandations. L’identité professionnelle du réviseur n’est pas vérifiée. L’hébergement était temporaire ; le lien pointe vers le dépôt sans promettre une démo active."
    ]
  },
  {
    "id": "finance",
    "title": "Ledger",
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
    ]
  },
  {
    "id": "voltforge",
    "title": "VoltForge",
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
      "The repository reports 0.22 percentage-point mean absolute efficiency error against 17 matched loads on a TI LM27402 buck evaluation board. The workspace includes a CLI, Streamlit UI, and downloadable run artifacts.",
      "Le dépôt rapporte une erreur absolue moyenne de rendement de 0,22 point sur 17 charges d’une carte TI LM27402. CLI, interface Streamlit et artefacts téléchargeables complètent le système."
    ],
    "scope": [
      "Published-board comparisons cover electrical efficiency with fixed reference parts at one input voltage. Buck–boost residual error, boost hardware validation, thermal validation, automatic part selection, and full operating-envelope coverage remain separate open questions.",
      "Les comparaisons aux cartes publiées concernent le rendement électrique, à composants fixes et une tension d’entrée. L’écart buck-boost, la validation matérielle du boost, la thermique, le choix automatique des composants et toute la plage de fonctionnement restent à vérifier."
    ]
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
    ]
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
    ]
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
    ]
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
ARCHIVE.push(["VoltForge / PySpice–OpenFOAM · technical report", "https://drive.google.com/file/d/1ni5R_GQEHTGwS3s5hsOFTjS3VWK2OwIO/view?usp=sharing"]);
