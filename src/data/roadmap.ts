import type {
  CrossCuttingBlock,
  RoadmapSection,
  RoadmapSemester,
  RoadmapTask,
  RoadmapYearBlock,
} from "../types";

function t(id: string, title: string, detail?: string): RoadmapTask {
  return detail ? { id, title, detail } : { id, title };
}

function sec(id: string, title: string, tasks: RoadmapTask[]): RoadmapSection {
  return { id, title, tasks };
}

let globalSemesterIndex = 1;

function semester(
  id: string,
  label: string,
  docPeriodStartYear: number,
  docPeriodLabel: string,
  prerequisite: string | undefined,
  sections: RoadmapSection[],
): RoadmapSemester {
  const s: RoadmapSemester = {
    id,
    globalIndex: globalSemesterIndex++,
    label,
    docPeriodStartYear,
    docPeriodLabel,
    prerequisite,
    sections,
  };
  return s;
}

export const ROADMAP_YEARS: RoadmapYearBlock[] = [
  {
    yearIndex: 1,
    title: "Année 1 — Fondations mathématiques & premiers pas ML",
    subtitle:
      "Du rattrapage S1 aux bases solides : maths, Python, ML supervisé.",
    semesters: [
      semester(
        "y1-s1",
        "Semestre 1 (rattrapage & bases)",
        2025,
        "Jan–Mars 2025",
        "Niveau lycée en maths, notions de base en programmation",
        [
          sec("y1-s1-math", "Mathématiques à acquérir", [
            t(
              "y1-s1-math-1",
              "Algèbre linéaire : vecteurs, matrices, produit matriciel, déterminant, valeurs propres",
              "Machine Learnia · Algèbre linéaire pour le ML (FR)",
            ),
            t(
              "y1-s1-math-2",
              "Calcul différentiel : dérivées, gradient, règle de la chaîne",
              "Lilian Weng — Math for DL (EN)",
            ),
            t(
              "y1-s1-math-3",
              "Statistiques : moyenne, variance, distributions (normale, Bernoulli)",
              "OpenClassrooms — Statistiques avec Python (FR)",
            ),
            t(
              "y1-s1-math-4",
              "Probabilités : Bayes, espérance, loi des grands nombres",
              "Bibm@th.net (FR)",
            ),
          ]),
          sec("y1-s1-py", "Programmation Python — niveau 0 à opérationnel", [
            t(
              "y1-s1-py-1",
              "Python 3 : listes, dicts, fonctions, classes, modules",
              "Zeste de Savoir — Apprendre Python (FR)",
            ),
            t(
              "y1-s1-py-2",
              "NumPy & Pandas : tableaux, DataFrames",
              "Machine Learnia — Python pour la Data Science (FR)",
            ),
            t(
              "y1-s1-py-3",
              "Matplotlib & Seaborn : visualisations",
              "Docs officielles + OpenClassrooms",
            ),
            t(
              "y1-s1-py-4",
              "Jupyter Notebook & VS Code / Anaconda",
            ),
            t(
              "y1-s1-py-5",
              "Git & GitHub : commits, branches",
              "Grafikart — Git en 30 min (FR)",
            ),
          ]),
          sec("y1-s1-proj", "Projets concrets S1", [
            t(
              "y1-s1-proj-1",
              "PROJET 1 — EDA Titanic (Kaggle) : nettoyage, 10 viz, 5 conclusions, GitHub",
            ),
            t(
              "y1-s1-proj-2",
              "PROJET 2 — Calculatrice de stats sur CSV (moyenne, médiane, variance, histogramme) + README FR",
            ),
          ]),
          sec("y1-s1-kpi", "Mesure des progrès S1", [
            t(
              "y1-s1-kpi-1",
              "20 exercices NumPy/Pandas HackerRank (débutant)",
            ),
            t(
              "y1-s1-kpi-2",
              "Projet Titanic EDA avec score Kaggle > 0.75",
            ),
            t(
              "y1-s1-kpi-3",
              "Repo GitHub propre : README + ≥10 commits",
            ),
            t(
              "y1-s1-kpi-4",
              "Régression linéaire réimplémentée à la main (sans sklearn)",
            ),
          ]),
        ],
      ),
      semester(
        "y1-s2",
        "Semestre 2",
        2025,
        "Avr–Sep 2025",
        "Python fonctionnel, bases maths S1, premier repo GitHub",
        [
          sec("y1-s2-math", "Mathématiques approfondies", [
            t(
              "y1-s2-math-1",
              "Algèbre avancée : SVD, PCA (théorie)",
              "MIT Gilbert Strang — Linear Algebra (EN)",
            ),
            t(
              "y1-s2-math-2",
              "Optimisation : descente de gradient, SGD, convexité",
              "Coursera — Optimisation pour le ML / Andrew Ng",
            ),
            t(
              "y1-s2-math-3",
              "Probabilités avancées : MLE, MAP",
              "INRIA — probabilité & stats pour l’ingénieur (FR)",
            ),
            t(
              "y1-s2-math-4",
              "Normes L1/L2, produits scalaires, espaces vectoriels",
              "Paul’s Online Math Notes (EN)",
            ),
          ]),
          sec("y1-s2-ml", "Machine learning supervisé", [
            t(
              "y1-s2-ml-1",
              "Régression linéaire & logistique (avec et sans sklearn)",
            ),
            t(
              "y1-s2-ml-2",
              "Arbres, Random Forest, SVM — scikit-learn + Machine Learnia",
            ),
            t(
              "y1-s2-ml-3",
              "Validation croisée & métriques (accuracy, F1, AUC-ROC, RMSE)",
            ),
            t(
              "y1-s2-ml-4",
              "Feature engineering : encodage, normalisation, imputation",
            ),
            t(
              "y1-s2-ml-5",
              "Pipelines scikit-learn",
            ),
            t(
              "y1-s2-ml-6",
              "Cours Coursera Machine Learning — Andrew Ng (ESSENTIEL)",
            ),
          ]),
          sec("y1-s2-proj", "Projets S2", [
            t(
              "y1-s2-proj-1",
              "PROJET 3 — Prédiction prix immobiliers (Boston/California Housing)",
            ),
            t(
              "y1-s2-proj-2",
              "PROJET 4 — Classifieur spam/ham (Naive Bayes vs SVM)",
            ),
            t(
              "y1-s2-proj-3",
              "PROJET 5 — Compétition Kaggle Titanic — viser top 30% + article",
            ),
          ]),
          sec("y1-s2-cert", "Certifications S2", [
            t(
              "y1-s2-cert-1",
              "Certificat ou complétion auditée — Machine Learning Andrew Ng",
            ),
            t(
              "y1-s2-cert-2",
              "Google Crash Course Machine Learning (EN)",
            ),
            t(
              "y1-s2-cert-3",
              "DataCamp Introduction to Python (1er chapitre min.)",
            ),
          ]),
          sec("y1-s2-net", "Réseau & communauté", [
            t(
              "y1-s2-net-1",
              "Profil LinkedIn pro (photo, résumé AI/ML)",
            ),
            t(
              "y1-s2-net-2",
              "Discord Machine Learnia — poster les projets",
            ),
            t(
              "y1-s2-net-3",
              "Suivre Andrew Ng, Goodfellow, LeCun, Chollet sur X",
            ),
            t(
              "y1-s2-net-4",
              "Newsletters The Batch, Data Elixir",
            ),
            t(
              "y1-s2-net-5",
              "Assister à un meetup Python/ML (Bavière)",
            ),
          ]),
          sec("y1-s2-kpi", "Mesure des progrès S2", [
            t("y1-s2-kpi-1", "Score Kaggle Titanic > 78%"),
            t("y1-s2-kpi-2", "3 projets avec README complets sur GitHub"),
            t("y1-s2-kpi-3", "Cours Coursera ML complété (certificat ou audit)"),
            t("y1-s2-kpi-4", "50+ connexions LinkedIn AI/ML"),
            t("y1-s2-kpi-5", "1 article technique (Medium ou blog)"),
          ]),
        ],
      ),
    ],
  },
  {
    yearIndex: 2,
    title: "Année 2 — Deep learning & spécialisation",
    subtitle: "DL, stage Praktikum, NLP & MLOps intro.",
    semesters: [
      semester(
        "y2-s1",
        "Semestre 3",
        2025,
        "Oct 2025–Mar 2026",
        "ML supervisé solide, Python, GitHub actif, 1 compétition Kaggle",
        [
          sec("y2-s1-dl", "Deep learning fondamental", [
            t(
              "y2-s1-dl-1",
              "Réseaux de neurones, backprop, activations",
              "Deep Learning Specialization — Andrew Ng",
            ),
            t(
              "y2-s1-dl-2",
              "PyTorch + TensorFlow/Keras — tutos officiels, Aladdin Persson",
            ),
            t(
              "y2-s1-dl-3",
              "CNN : convolutions, pooling, LeNet→ResNet — CS231n",
            ),
            t(
              "y2-s1-dl-4",
              "Régularisation : Dropout, BatchNorm, L1/L2",
            ),
            t(
              "y2-s1-dl-5",
              "Optimiseurs : SGD+momentum, Adam, RMSProp — Distill",
            ),
            t(
              "y2-s1-dl-6",
              "GPU : Colab & Kaggle Notebooks",
            ),
          ]),
          sec("y2-s1-proj", "Projets S3", [
            t(
              "y2-s1-proj-1",
              "PROJET 6 — MNIST puis CIFAR-10, CNN PyTorch, MLflow",
            ),
            t(
              "y2-s1-proj-2",
              "PROJET 7 — Détection YOLO v5, démo Gradio",
            ),
            t(
              "y2-s1-proj-3",
              "PROJET 8 — Kaggle Digit Recognizer / Dogs vs Cats — top 20%",
            ),
          ]),
          sec("y2-s1-cert", "Certifications & stage", [
            t(
              "y2-s1-cert-1",
              "Deep Learning Specialization (en cours / complété)",
            ),
            t(
              "y2-s1-cert-2",
              "PyTorch Fundamentals — Microsoft Learn (gratuit)",
            ),
            t(
              "y2-s1-cert-3",
              "Candidatures Praktikum — startups / recherche (DE)",
            ),
          ]),
          sec("y2-s1-kpi", "Mesure des progrès S3", [
            t("y2-s1-kpi-1", "ResNet from scratch — >92% CIFAR-10"),
            t("y2-s1-kpi-2", "Démo hébergée Hugging Face Spaces ou Gradio"),
            t("y2-s1-kpi-3", "≥2 cours Deep Learning Spec. complétés"),
            t("y2-s1-kpi-4", "1 contribution GitHub sur repo 100+ ★"),
          ]),
        ],
      ),
      semester(
        "y2-s2",
        "Semestre 4",
        2026,
        "Avr–Sep 2026",
        "CNN maîtrisés, PyTorch opérationnel, stage ou projet pro",
        [
          sec("y2-s2-nlp", "NLP & transformers", [
            t(
              "y2-s2-nlp-1",
              "NLP classique : TF-IDF, word2vec, GloVe",
            ),
            t(
              "y2-s2-nlp-2",
              "Transformer — papier Attention Is All You Need + 3Blue1Brown",
            ),
            t(
              "y2-s2-nlp-3",
              "BERT, GPT, T5 — fine-tuning Hugging Face",
            ),
            t(
              "y2-s2-nlp-4",
              "LangChain — apps LLM",
            ),
            t(
              "y2-s2-nlp-5",
              "Métriques BLEU, ROUGE, BERTScore",
            ),
          ]),
          sec("y2-s2-mlops", "MLOps initiation", [
            t("y2-s2-mlops-1", "Docker — modèles ML"),
            t("y2-s2-mlops-2", "MLflow tracking & registry"),
            t("y2-s2-mlops-3", "FastAPI — API modèles"),
            t("y2-s2-mlops-4", "GitHub Actions CI/CD ML"),
            t("y2-s2-mlops-5", "Weights & Biases (compte étudiant)"),
          ]),
          sec("y2-s2-proj", "Projets S4", [
            t(
              "y2-s2-proj-1",
              "PROJET 9 — QA fine-tune BERT SQuAD v2 + FastAPI + Docker",
            ),
            t(
              "y2-s2-proj-2",
              "PROJET 10 — Sentiments multilingues FR/DE/EN — Gradio",
            ),
            t(
              "y2-s2-proj-3",
              "PROJET 11 — Compétition Kaggle NLP — médaille bronze",
            ),
          ]),
          sec("y2-s2-stage", "Stage / Werkstudent", [
            t(
              "y2-s2-stage-1",
              "Stage 3–6 mois — Junior ML / DS intern / AI research intern",
            ),
            t(
              "y2-s2-stage-2",
              "CV allemand + anglais (Europass)",
            ),
          ]),
          sec("y2-s2-os", "Open source S4", [
            t(
              "y2-s2-os-1",
              "Contribution doc scikit-learn ou Hugging Face (good first issue)",
            ),
            t(
              "y2-s2-os-2",
              "Package Python utilitaire publié sur PyPI",
            ),
            t(
              "y2-s2-os-3",
              "Hacktoberfest — contribution",
            ),
          ]),
          sec("y2-s2-kpi", "Mesure des progrès S4", [
            t("y2-s2-kpi-1", "Modèle NLP déployé avec API fonctionnelle"),
            t("y2-s2-kpi-2", "Stage obtenu + lettre de recommandation"),
            t("y2-s2-kpi-3", "1 PR mergée dans repo open source majeur"),
            t("y2-s2-kpi-4", "Médaille Kaggle (bronze min.)"),
            t("y2-s2-kpi-5", "Deep Learning Specialization complétée"),
          ]),
        ],
      ),
    ],
  },
  {
    yearIndex: 3,
    title: "Année 3 — Spécialisation avancée & industry-grade",
    subtitle: "Une spécialisation approfondie, projets complexes, compétitions.",
    semesters: [
      semester(
        "y3-s1",
        "Semestre 5",
        2026,
        "Oct 2026–Mar 2027",
        "DL solide, 1 stage, 5+ projets GitHub, PyTorch + HF",
        [
          sec("y3-s1-spec", "Choisir SA spécialisation", [
            t("y3-s1-spec-a", "OPTION A — Computer Vision (YOLO, SAM, GAN…)"),
            t("y3-s1-spec-b", "OPTION B — NLP/LLM (RAG, agents, fine-tune LLM)"),
            t("y3-s1-spec-c", "OPTION C — MLOps/Platform (K8s, Kubeflow…)"),
            t("y3-s1-spec-d", "OPTION D — Reinforcement learning"),
          ]),
          sec("y3-s1-math", "Mathématiques avancées", [
            t("y3-s1-math-1", "Théorie de l’information — MacKay"),
            t("y3-s1-math-2", "Méthodes bayésiennes — PGM Coursera"),
            t("y3-s1-math-3", "Optimisation convexe — Boyd"),
          ]),
          sec("y3-s1-proj", "Projets S5", [
            t(
              "y3-s1-proj-1",
              "PROJET 12 — Projet industry-grade selon spécialisation",
            ),
            t(
              "y3-s1-proj-2",
              "PROJET 13 — Reproduction papier ArXiv récent + blog",
            ),
            t(
              "y3-s1-proj-3",
              "PROJET 14 — Projet collaboratif / hackathon / KDD Cup",
            ),
          ]),
          sec("y3-s1-cert", "Certifications S5", [
            t(
              "y3-s1-cert-1",
              "AWS ML Specialty OU Google Professional ML Engineer",
            ),
            t("y3-s1-cert-2", "fast.ai — Practical Deep Learning for Coders"),
            t("y3-s1-cert-3", "MLOps Specialization — Coursera"),
          ]),
          sec("y3-s1-kpi", "Mesure des progrès S5", [
            t(
              "y3-s1-kpi-1",
              "Projet industry-grade + démo live + GitHub (viser 50+ ★)",
            ),
            t("y3-s1-kpi-2", "Papier ArXiv reproduit — blog >500 vues"),
            t("y3-s1-kpi-3", "Certif cloud AWS ou Google obtenue"),
            t("y3-s1-kpi-4", "Intervention meetup ou conférence étudiante"),
          ]),
        ],
      ),
      semester(
        "y3-s2",
        "Semestre 6",
        2027,
        "Avr–Sep 2027",
        "Spécialisation 3+ mois, certif cloud",
        [
          sec("y3-s2-ops", "MLOps & production ML", [
            t("y3-s2-ops-1", "Kubernetes pour ML — Xavki (FR)"),
            t("y3-s2-ops-2", "Feature stores : Feast, Tecton"),
            t("y3-s2-ops-3", "Monitoring drift — Evidently AI"),
            t("y3-s2-ops-4", "Pipelines : Airflow, Kubeflow, Prefect"),
            t("y3-s2-ops-5", "Terraform — HashiCorp Learn"),
            t("y3-s2-ops-6", "Cloud ML : SageMaker ou Vertex AI labs"),
          ]),
          sec("y3-s2-sys", "System design ML", [
            t(
              "y3-s2-sys-1",
              "Livre Designing Machine Learning Systems — Chip Huyen",
            ),
            t(
              "y3-s2-sys-2",
              "Lire engineering blogs : Netflix, Airbnb, Uber",
            ),
          ]),
          sec("y3-s2-proj", "Projets S6", [
            t(
              "y3-s2-proj-1",
              "PROJET 15 — Système ML end-to-end (Airflow, MLflow, FastAPI, Grafana)",
            ),
            t(
              "y3-s2-proj-2",
              "PROJET 16 — Contribution majeure open source top-100",
            ),
            t(
              "y3-s2-proj-3",
              "PROJET 17 — Bachelorarbeit — sujet recherche × industrie",
            ),
          ]),
          sec("y3-s2-job", "Emploi étudiant / 2e stage", [
            t(
              "y3-s2-job-1",
              "Werkstudent 15–20h ou 2e stage — négocier sujet Bachelorarbeit",
            ),
          ]),
          sec("y3-s2-kpi", "Mesure des progrès S6", [
            t("y3-s2-kpi-1", "Système ML end-to-end documenté GitHub"),
            t("y3-s2-kpi-2", "Werkstudent ou stage tier-1"),
            t("y3-s2-kpi-3", "2+ contributions OS majeures mergées"),
            t("y3-s2-kpi-4", "Portfolio 8+ projets, 200+ followers GitHub"),
            t("y3-s2-kpi-5", "Mémoire soumis ou en rédaction"),
          ]),
        ],
      ),
    ],
  },
  {
    yearIndex: 4,
    title: "Année 4 — Premier emploi & excellence technique",
    subtitle: "Master ou emploi, LLM senior anticipé, flagship.",
    semesters: [
      semester(
        "y4-s1",
        "Semestre 7",
        2027,
        "Oct 2027–Mar 2028",
        "Bachelor obtenu ou en cours, portfolio, 2 stages, certif cloud",
        [
          sec("y4-s1-path", "Master ou emploi", [
            t(
              "y4-s1-path-1",
              "Décision : Master (Ansbach, TUM, KIT, RWTH…) vs emploi direct junior ML",
            ),
          ]),
          sec("y4-s1-skill", "Compétences senior anticipées", [
            t("y4-s1-skill-1", "LLM : fine-tuning, RLHF, alignment — LLM Bootcamp"),
            t("y4-s1-skill-2", "Efficient ML : quantization, pruning, distillation"),
            t("y4-s1-skill-3", "Multimodal : CLIP, DALL·E, GPT-4V"),
            t("y4-s1-skill-4", "Foundation models & évaluation"),
            t("y4-s1-skill-5", "AI Ethics & AI Act (UE)"),
          ]),
          sec("y4-s1-proj", "Projets S7", [
            t(
              "y4-s1-proj-1",
              "PROJET 18 — App LLM complète RAG + mémoire + eval — cloud",
            ),
            t(
              "y4-s1-proj-2",
              "PROJET 19 — Contribution haut niveau PyTorch/TF/HF",
            ),
            t(
              "y4-s1-proj-3",
              "PROJET 20 — Projet flagship entretien",
            ),
          ]),
          sec("y4-s1-comp", "Compétitions & reconnaissance", [
            t("y4-s1-comp-1", "Viser Kaggle Master / Grandmaster"),
            t("y4-s1-comp-2", "Hackathons européens"),
            t("y4-s1-comp-3", "Soumission workshop NeurIPS/ICML/ICLR/EMNLP"),
          ]),
          sec("y4-s1-kpi", "Mesure des progrès S7", [
            t("y4-s1-kpi-1", "Premier emploi OU admission master top"),
            t("y4-s1-kpi-2", "Projet flagship démo 5 min"),
            t("y4-s1-kpi-3", "Kaggle Expert ou Candidate Master"),
            t("y4-s1-kpi-4", "500+ LinkedIn, 300+ GitHub followers"),
            t("y4-s1-kpi-5", "1 article de conférence soumis"),
          ]),
        ],
      ),
      semester(
        "y4-s2",
        "Semestre 8",
        2028,
        "Avr–Sep 2028",
        "Emploi ou master confirmé",
        [
          sec("y4-s2-int", "Préparation entretiens", [
            t("y4-s2-int-1", "LeetCode 150 — NeetCode"),
            t("y4-s2-int-2", "ML theory interview prep"),
            t("y4-s2-int-3", "ML system design — livre Aminian"),
            t("y4-s2-int-4", "Behavioral STAR — EN & DE"),
            t("y4-s2-int-5", "Mock interviews Pramp / interviewing.io"),
          ]),
          sec("y4-s2-sota", "Veille & état de l’art", [
            t("y4-s2-sota-1", "ArXiv + Semantic Scholar + newsletters"),
            t("y4-s2-sota-2", "Podcasts & conférences NeurIPS, ICML, ICLR…"),
          ]),
          sec("y4-s2-proj", "Projets S8", [
            t(
              "y4-s2-proj-1",
              "PROJET 21 — Contribution recherche + preprint ArXiv",
            ),
            t(
              "y4-s2-proj-2",
              "PROJET 22 — Ressource communautaire FR ML",
            ),
          ]),
          sec("y4-s2-kpi", "Mesure des progrès S8", [
            t("y4-s2-kpi-1", "100+ LeetCode, 5 mocks"),
            t("y4-s2-kpi-2", "Offre ML Engineer junior–mid"),
            t("y4-s2-kpi-3", "Publication ArXiv ou workshop"),
            t("y4-s2-kpi-4", "Speaker meetup / conférence régionale"),
          ]),
        ],
      ),
    ],
  },
  {
    yearIndex: 5,
    title: "Année 5 — Expertise & leadership technique",
    subtitle: "Référence dans la spécialisation, top entreprises.",
    semesters: [
      semester(
        "y5-s1",
        "Semestre 9",
        2028,
        "Oct 2028–Mar 2029",
        "2+ ans exp. ou fin master, portfolio, réseau",
        [
          sec("y5-s1-skill", "Compétences senior ML Engineer", [
            t(
              "y5-s1-skill-1",
              "Systèmes ML grande échelle : latence, charge",
            ),
            t("y5-s1-skill-2", "Leadership technique — RFCs, mentorat"),
            t("y5-s1-skill-3", "Recherche appliquée & limitations SOTA"),
            t("y5-s1-skill-4", "Business acumen & ROI modèles"),
            t("y5-s1-skill-5", "AI safety & audits"),
            t("y5-s1-skill-6", "Rust pour perf critiques"),
          ]),
          sec("y5-s1-pub", "Conférences & publications", [
            t("y5-s1-pub-1", "Soumission venue top-tier"),
            t("y5-s1-pub-2", "Organiser meetup / workshop local"),
            t("y5-s1-pub-3", "Articles Towards Data Science / Substack — 1000+ abonnés"),
          ]),
          sec("y5-s1-proj", "Projets S9", [
            t(
              "y5-s1-proj-1",
              "PROJET 23 — Système research-grade / publication potentielle",
            ),
            t(
              "y5-s1-proj-2",
              "PROJET 24 — Leadership OS — 500+ ★, communauté",
            ),
            t(
              "y5-s1-proj-3",
              "PROJET 25 — PoC startup IA",
            ),
          ]),
          sec("y5-s1-kpi", "Mesure des progrès S9", [
            t("y5-s1-kpi-1", "Poste Mid/Senior ML tier-1 ou scale-up"),
            t("y5-s1-kpi-2", "Publication citée"),
            t("y5-s1-kpi-3", "Projet OS 500+ ★"),
            t("y5-s1-kpi-4", "1000+ followers LinkedIn/GitHub — expert reconnu"),
          ]),
        ],
      ),
      semester(
        "y5-s2",
        "Semestre 10",
        2029,
        "Avr–Sep 2029",
        "Senior-track, présence publique",
        [
          sec("y5-s2-target", "Cibles emploi top-tier", [
            t(
              "y5-s2-target-1",
              "Entreprises EU/US AAA — Mistral, DeepMind, Google, Meta…",
            ),
            t(
              "y5-s2-target-2",
              "Postes Senior/Staff ML — salaires cibles doc",
            ),
          ]),
          sec("y5-s2-pres", "Présence internationale", [
            t("y5-s2-pres-1", "GitHub 10+ projets, 1000+ followers"),
            t("y5-s2-pres-2", "Blog 50+ articles, 2000+ abonnés"),
            t("y5-s2-pres-3", "Kaggle Expert/Master"),
            t("y5-s2-pres-4", "2+ conférences internationales"),
            t("y5-s2-pres-5", "LinkedIn 2000+ connexions qualité"),
          ]),
          sec("y5-s2-proj", "Projets S10 — portfolio final", [
            t(
              "y5-s2-proj-1",
              "PROJET 26 — Projet signature / marque professionnelle",
            ),
            t(
              "y5-s2-proj-2",
              "PROJET 27 — Toolkit/librairie utilisée au quotidien",
            ),
            t(
              "y5-s2-proj-3",
              "PROJET 28 — Impact social avec ONG / institution",
            ),
          ]),
          sec("y5-s2-kpi", "Bilan 5 ans", [
            t(
              "y5-s2-kpi-1",
              "Emploi top-50 mondiale IA, >80k€ EU",
            ),
            t(
              "y5-s2-kpi-2",
              "GitHub reconnu — 1000+ followers, 3+ projets 200+ ★",
            ),
            t(
              "y5-s2-kpi-3",
              "Présence publique — 1000+ abonnés, conférencier",
            ),
            t(
              "y5-s2-kpi-4",
              "Réseau 2000+ LinkedIn, mentor actif",
            ),
            t(
              "y5-s2-kpi-5",
              "1+ publication citée, contributions top-50 GitHub",
            ),
            t(
              "y5-s2-kpi-6",
              "Maîtrise spécialisation + MLOps + cloud + system design",
            ),
          ]),
        ],
      ),
    ],
  },
];

export const ROADMAP_CROSS: CrossCuttingBlock = {
  id: "cross",
  title: "Éléments transversaux — tout au long du parcours",
  sections: [
    sec("cross-portfolio", "Portfolio", [
      t(
        "cross-portfolio-1",
        "README pro sur chaque repo — GIF démo, badges",
      ),
      t(
        "cross-portfolio-2",
        "Site portfolio GitHub Pages / Hugo",
      ),
      t(
        "cross-portfolio-3",
        "Hugging Face Spaces pour démos",
      ),
      t(
        "cross-portfolio-4",
        "Blog technique — 1 article / mois objectif",
      ),
      t(
        "cross-portfolio-5",
        "Pseudo cohérent partout — photo pro",
      ),
    ]),
    sec("cross-network", "Réseau", [
      t(
        "cross-network-1",
        "Conférences : Applied ML Days, PyData, EuroPython…",
      ),
      t(
        "cross-network-2",
        "Meetups Munich / Berlin — présentiel dès année 1",
      ),
      t(
        "cross-network-3",
        "Kaggle — 2+ compétitions / an",
      ),
      t(
        "cross-network-4",
        "Discord Machine Learnia, Hugging Face, fast.ai",
      ),
    ]),
    sec("cross-interview", "Entretiens (progressif)", [
      t(
        "cross-interview-1",
        "LeetCode + ML theory + system design + behavioral",
      ),
      t(
        "cross-interview-2",
        "Mock interviews enregistrées",
      ),
    ]),
  ],
};

export function collectAllTaskIds(): string[] {
  const ids: string[] = [];
  for (const y of ROADMAP_YEARS) {
    for (const sem of y.semesters) {
      for (const section of sem.sections) {
        for (const task of section.tasks) {
          ids.push(task.id);
        }
      }
    }
  }
  for (const section of ROADMAP_CROSS.sections) {
    for (const task of section.tasks) {
      ids.push(task.id);
    }
  }
  return ids;
}

export function defaultProgressMap(): import("../types").ProgressMap {
  const all = collectAllTaskIds();
  const m: import("../types").ProgressMap = {};
  for (const id of all) {
    m[id] = id.startsWith("y1-s1-") ? "done" : "pending";
  }
  return m;
}
