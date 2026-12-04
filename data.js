// ─────────────────────────────────────────────────────────────────────────────
// All site content lives here.
// Translatable values are written as { en: '...', fr: '...' }.
// A plain string is used as-is in both languages (names, tools, etc.).
// ─────────────────────────────────────────────────────────────────────────────

// Interface strings for the static parts of index.html (elements with data-i18n)
const UIStrings = {
  en: {
    explorer: 'Explorer',
    mission: 'Turning data into decisions that matter',
    queryResults: 'Query results',
    rowReturned: '1 row returned',
    aboutIntro: "I'm a data professional passionate about AI, data, and building impactful solutions. I design data pipelines, train models, and build analytics products with a focus on solving real-world problems.",
    aboutP2: "I am currently pursuing a Master's degree in Fundamental and Applied Mathematics at Université de Poitiers in France, strengthening my foundations in probability, statistics, and mathematical modeling. Working at the intersection of data, business, and technology, I focus on transforming raw data into actionable insights. What energizes me most is building automated systems and analytical frameworks that empower teams to make smarter, faster decisions.",
    aboutP3: 'As a Business Data Analyst at TOGOCOM (2024–2026), I improved customer conversion by 15%, increased new acquisitions by 20%, and optimized product availability by 25%, while delivering scalable reporting solutions and real-time dashboards used by decision-makers across the organization.',
    connected: 'Connected',
    live: 'Live',
    toggleNav: 'Toggle navigation',
    downloadResume: 'Download resume (PDF)',
    portraitAlt: 'Portrait of Yendouboan MINLEKIB',
    resumeStarted: 'Resume download started!',
    switchLang: 'Passer le site en français',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    present: 'Present'
  },
  fr: {
    explorer: 'Explorateur',
    mission: 'Transformer les données en décisions qui comptent',
    queryResults: 'Résultats de la requête',
    rowReturned: '1 ligne retournée',
    aboutIntro: "Professionnel de la donnée, je suis passionné par l'IA, les données et la création de solutions à fort impact. Je conçois des pipelines de données, j'entraîne des modèles et je développe des produits analytiques pour résoudre des problèmes concrets.",
    aboutP2: "Je suis actuellement un Master Mathématiques Fondamentales et Applications à l'Université de Poitiers, en France, pour consolider mes bases en probabilités, statistiques et modélisation mathématique. À la croisée de la donnée, du business et de la technologie, je transforme des données brutes en informations exploitables. Ce qui me motive le plus : construire des systèmes automatisés et des cadres d'analyse qui aident les équipes à décider plus vite et mieux.",
    aboutP3: "En tant que Business Data Analyst chez TOGOCOM (2024–2026), j'ai amélioré la conversion client de 15 %, augmenté les nouvelles acquisitions de 20 % et optimisé la disponibilité des produits de 25 %, tout en livrant des solutions de reporting évolutives et des tableaux de bord temps réel utilisés par les décideurs de l'entreprise.",
    connected: 'Connecté',
    live: 'En ligne',
    toggleNav: 'Afficher/masquer la navigation',
    downloadResume: 'Télécharger le CV (PDF)',
    portraitAlt: 'Portrait de Yendouboan MINLEKIB',
    resumeStarted: 'Téléchargement du CV démarré !',
    switchLang: 'Switch the site to English',
    themeToLight: 'Passer en mode clair',
    themeToDark: 'Passer en mode sombre',
    present: 'Présent'
  }
};

// Short month names used in experience dates ("Apr 2024" → "avr. 2024")
const MonthNames = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
};

// Experience Data
// Dates: "YYYY", "Mon YYYY" (English month abbreviation) or "Present".
// Each entry of `description` becomes a bullet point. Markdown links [text](url) are supported.
const ExperiencesData = [
  {
    organization: 'Université de Poitiers (France)',
    role: {
      en: 'MSc Fundamental and Applied Mathematics',
      fr: 'Master Mathématiques Fondamentales et Applications'
    },
    from_date: '2026',
    to_date: 'Present',
    description: {
      en: [
        'Relevant courses: integration and probability, statistics, mathematical modeling, advanced linear algebra, Python.'
      ],
      fr: [
        'Cours pertinents : intégration et probabilités, statistiques, modélisation mathématique, algèbre linéaire avancée, Python.'
      ]
    }
  },
  {
    organization: 'TOGOCOM - AXIAN Telecom',
    role: 'Business Data Analyst',
    from_date: 'Apr 2024',
    to_date: 'Jul 2026',
    description: {
      en: [
        'Designed, built, and maintained weekly, monthly, and ad hoc reporting models on commercial agency performance, providing detailed insights for teams and management.',
        'Analyzed and monitored customer conversion rates by agency, zone, and region, achieving a 15% improvement through in-depth analysis (PostgreSQL, Power BI, Python, statistics).',
        'Delivered key commercial performance metrics, including revenue (ARPU, ADU), survival rate, and active subscribers (RGS 30, 90) across agencies, zones, and regions.',
        'Implemented an automated reporting system for customer acquisition, highlighting a 20% increase in new acquisitions.',
        'Developed, managed, and automated interactive Power BI dashboards (War Room) for Sales & Distribution leadership, enabling 360° monitoring of business activities with high data availability.',
        'Automated product availability reporting across sales points, improving availability by 25% (Excel, SQL, Pentaho).',
        'Conducted sales force segmentation and ad hoc analyses, and supported commercial campaign management.',
        'Reduced reporting processing time by 30% through optimization and automation of workflows (SQL, Python).'
      ],
      fr: [
        "Conception, développement et maintenance de modèles de reporting hebdomadaires, mensuels et ad hoc sur la performance des agences commerciales, fournissant des analyses détaillées aux équipes et à la direction.",
        "Analyse et suivi des taux de conversion client par agence, zone et région, avec une amélioration de 15 % grâce à des analyses approfondies (PostgreSQL, Power BI, Python, statistiques).",
        "Production des indicateurs clés de performance commerciale : revenus (ARPU, ADU), taux de survie et abonnés actifs (RGS 30, 90) par agence, zone et région.",
        "Mise en place d'un système de reporting automatisé sur l'acquisition client, mettant en évidence une hausse de 20 % des nouvelles acquisitions.",
        "Développement, gestion et automatisation de tableaux de bord Power BI interactifs (War Room) pour la direction Ventes & Distribution, permettant un suivi à 360° des activités avec une haute disponibilité des données.",
        "Automatisation du reporting de disponibilité des produits dans les points de vente, avec une amélioration de la disponibilité de 25 % (Excel, SQL, Pentaho).",
        "Segmentation de la force de vente, analyses ad hoc et appui à la gestion des campagnes commerciales.",
        "Réduction de 30 % du temps de traitement du reporting grâce à l'optimisation et à l'automatisation des flux (SQL, Python)."
      ]
    }
  },
  {
    organization: 'Microsoft',
    role: 'Beta Microsoft Student Ambassador',
    from_date: 'Sep 2023',
    to_date: 'Present',
    description: {
      en: [
        'Help other students, build strong technology communities, and develop technical and professional skills for the future.',
        'Competencies: Microsoft Azure, community engagement, leadership, event organizing.'
      ],
      fr: [
        "Accompagner d'autres étudiants, bâtir des communautés technologiques solides et développer des compétences techniques et professionnelles d'avenir.",
        "Compétences : Microsoft Azure, animation de communauté, leadership, organisation d'événements."
      ]
    }
  },
  {
    organization: 'Université de Lomé',
    role: {
      en: 'BSc Fundamental Mathematics',
      fr: 'Licence Mathématiques Fondamentales'
    },
    from_date: '2020',
    to_date: '2024',
    description: {
      en: [
        'Relevant courses: linear and multilinear algebra, algebraic structures, algorithms, C and R programming, probability and statistics, measure and integration, Lp spaces.'
      ],
      fr: [
        'Cours pertinents : algèbre linéaire et multilinéaire, structures algébriques, algorithmique, programmation C et R, probabilités et statistiques, mesure et intégration, espaces Lp.'
      ]
    }
  }
];

// Typing effect roles
const TypingRoles = {
  en: ['Data Analyst', 'Data Scientist', 'Data Engineer', 'AI Enthusiast', 'Problem Solver'],
  fr: ['Data Analyst', 'Data Scientist', 'Data Engineer', "Passionné d'IA", 'Résolveur de problèmes']
};

// Link type → tooltip text (used by renderProjects and renderAppearances)
const LINK_TOOLTIPS = {
  github:      'github',
  website:     { en: 'visit', fr: 'visiter' },
  publication: 'publication',
  linkedin:    'linkedin',
  youtube:     'youtube',
  spotify:     'spotify',
  roblox:      'roblox'
};

// Portfolio items — projects (type: 'project') and appearances (type: 'appearance')
// If a project has no image (or the image fails to load), a placeholder is rendered.
const PortfolioData = [
  // ── Projects ──────────────────────────────────────────────────────────────
  {
    type: 'project',
    title: { en: 'Data Warehouse and Analytics', fr: 'Data Warehouse et analytique' },
    description: {
      en: 'A comprehensive data warehousing and analytics solution, from building a PostgreSQL data warehouse to generating actionable insights. Built as a portfolio project, it highlights industry best practices in data engineering and analytics.',
      fr: "Une solution complète d'entrepôt de données et d'analytique, de la construction d'un data warehouse PostgreSQL à la production d'insights exploitables. Réalisé comme projet de portfolio, il met en avant les bonnes pratiques du data engineering et de l'analyse de données."
    },
    image: 'assets/images/projects/data-warehouse.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/postgresql-data-warehouse-projet' }
    ]
  },
  {
    type: 'project',
    title: { en: 'Cakes Scraping Pipeline', fr: 'Pipeline de scraping de recettes' },
    description: {
      en: 'An end-to-end data pipeline that extracts recipe data from cuisine-libre.org, orchestrates it with Apache Airflow, stores it in Azure Data Lake, transforms it with Azure Data Factory, queries it via Azure Synapse Analytics, and visualizes insights in Tableau.',
      fr: 'Un pipeline de données de bout en bout qui extrait des recettes de cuisine-libre.org, les orchestre avec Apache Airflow, les stocke dans Azure Data Lake, les transforme avec Azure Data Factory, les interroge via Azure Synapse Analytics et visualise les résultats dans Tableau.'
    },
    image: 'assets/images/projects/diagramme_cake_scraping.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/cake_scraping' }
    ]
  },
  {
    type: 'project',
    title: { en: 'Customer Churn Prediction', fr: "Prédiction de l'attrition client" },
    description: {
      en: 'Exploratory data analysis to identify the factors driving churn, then development and training of classification models (Logistic Regression, Random Forest, Gradient Boosting) to predict it (Python, Pandas, Scikit-learn, Seaborn, Matplotlib).',
      fr: "Analyse exploratoire pour identifier les facteurs de l'attrition (churn), puis développement et entraînement de modèles de classification (régression logistique, Random Forest, Gradient Boosting) pour la prédire (Python, Pandas, Scikit-learn, Seaborn, Matplotlib)."
    },
    image: 'assets/images/projects/churn.svg',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/Customers-Churn-Prediction' }
    ]
  },
  {
    type: 'project',
    title: { en: 'Household Segmentation', fr: 'Segmentation des ménages' },
    description: {
      en: 'Identification of U.S. households that struggle to obtain credit, then segmentation into groups for targeted outreach: exploratory analysis, K-Means clustering, PCA for dimensionality reduction, and interactive visualization (Plotly, Pandas, Scikit-learn, NumPy).',
      fr: "Identification des ménages américains ayant des difficultés d'accès au crédit, puis segmentation en groupes pour des actions ciblées : analyse exploratoire, clustering K-Means, ACP pour la réduction de dimension et visualisation interactive (Plotly, Pandas, Scikit-learn, NumPy)."
    },
    image: 'assets/images/projects/segmentation.svg',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/-Segmentation-des-menages-en-groupes' }
    ]
  }
];

// Skills Data
const SkillsData = [
  { category: { en: 'Programming', fr: 'Programmation' }, tags: ['Python', 'R', 'SQL', 'NoSQL', 'Bash', 'Spark', { en: 'OOP', fr: 'POO' }] },
  { category: { en: 'Databases', fr: 'Bases de données' }, tags: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis', 'BigQuery', 'Snowflake', 'Azure Data Lake', 'Databricks'] },
  { category: { en: 'Data Visualization', fr: 'Visualisation de données' }, tags: ['Power BI', 'Tableau', 'Looker', 'Excel', 'think-cell', 'Superset', 'Streamlit', 'Dash', 'Metabase'] },
  { category: { en: 'ETL & Orchestration', fr: 'ETL et orchestration' }, tags: ['Pentaho Data Integration', 'Talend Open Studio', 'Apache Airflow', 'dbt', 'ETL/ELT'] },
  { category: 'Machine Learning', tags: ['Scikit-learn', 'Classification', 'Clustering', { en: 'PCA', fr: 'ACP' }, 'Pandas', 'NumPy'] },
  { category: 'Cloud & DevOps', tags: ['Google Cloud', 'Azure', 'Docker', 'CI/CD', 'Git', 'Linux', 'Windows Server'] },
  { category: { en: 'Mathematics', fr: 'Mathématiques' }, tags: [
    { en: 'Statistics', fr: 'Statistiques' },
    { en: 'A/B Testing', fr: 'Tests A/B' },
    { en: 'Linear Algebra', fr: 'Algèbre linéaire' },
    { en: 'Time Series', fr: 'Séries temporelles' }
  ] },
  { category: 'Certifications', tags: ['Applied Data Science Lab', 'Google Data Analytics Professional', 'IBM Machine Learning Professional'] },
  { category: { en: 'Soft Skills', fr: 'Savoir-être' }, tags: [
    { en: 'Critical Thinking', fr: 'Esprit critique' },
    { en: 'Problem Solving', fr: 'Résolution de problèmes' },
    { en: 'Teamwork', fr: "Travail d'équipe" },
    { en: 'Business Analysis', fr: 'Analyse métier' },
    { en: 'Data Strategy', fr: 'Stratégie data' },
    { en: 'Customer Service', fr: 'Service client' }
  ] }
];

// Acknowledgements Data — the section is hidden while this list is empty.
// Example: { name: 'Jane Doe', url: 'https://www.linkedin.com/in/janedoe/' }
const AcknowledgementsData = [];
