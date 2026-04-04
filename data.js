// Experience Data
const ExperiencesData = [
  {
    organization: "TOGOCOM - AXIAN Telecom",
    role: "Business Data Analyst",
    from_date: "Avr 2024",
    to_date: "Présent",
    description:
      `● Mise en place d'un rapport sur l'acquisition de clients, mettant en évidence une augmentation de 20% des nouvelles acquisitions\n● Analyse et suivi des taux de conversion clients de l'agence, avec une amélioration de 15% (PostgreSQL, Power BI, Python, statistiques)\n● Automatisation des rapports de disponibilité des produits sur les points de vente, optimisant la disponibilité de 25% (Excel, SQL, Pentaho)\n● Réduction du temps de traitement des rapports de 30% grâce à l'optimisation des tâches automatisées (SQL, Python)\n● Maintien d'une War Room pour la Direction Ventes et Distribution — tableaux de bord Power BI interactifs accessibles via un portail, 360° de monitoring\n● Segmentation de la force de vente, analyses adhoc, gestion des campagnes`
  },
  {
    organization: "MICROSOFT",
    role: "Beta Microsoft Student Ambassador",
    from_date: "Sep 2023",
    to_date: "Présent",
    description:
      `● Aide d'autres étudiants et création de communautés technologiques fortes\n● Compétences : Microsoft Azure, Community Engagement, Leadership, Event Organizing`
  },
  {
    organization: "Université de Lomé",
    role: "Étudiant — Licence Fondamentale Mathématiques",
    from_date: "2020",
    to_date: "2024",
    description:
      `● Cours : Algèbre linéaire et multilinéaire, Algorithmes, Programmation C & R, Probabilités, Statistiques, Mesures et intégration`
  }
];

// Typing effect roles
const TypingRoles = ['Data Analyst', 'Data Scientist', 'Microsoft Ambassador'];

// Link type → tooltip text (used by renderProjects and renderAppearances)
const LINK_TOOLTIPS = {
  github:      'github',
  website:     'visit',
  publication: 'publication',
  linkedin:    'linkedin',
  youtube:     'youtube',
  spotify:     'spotify',
  roblox:      'roblox'
};

// Portfolio items — projects (type: 'project') and appearances (type: 'appearance')
const PortfolioData = [
  // ── Projects ──────────────────────────────────────────────────────────────
  {
    type: 'project',
    title: 'Data Warehouse and Analytics Project',
    description: "This project demonstrates a comprehensive data warehousing and analytics solution, from building a data warehouse to generating actionable insights. Designed as a portfolio project, it highlights industry best practices in data engineering and analytics",
    image: 'assets/images/projects/data-warehouse.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/postgresql-data-warehouse-projet' }
    ]
  },
  {
    type: 'project',
    title: 'Cakes scraping',
    description: "This project demonstrates a complete data pipeline that extracts recipe data from a public website cuisine-libre.org, processes it with Apache Airflow, stores it in Azure Data Lake, transforms and migrates it with Azure Data Factory, queries it via Azure Synapse Analytics, and finally visualizes insights using Tableau. The project showcases the end-to-end capabilities of modern data engineering and analytics tools, from data ingestion to actionable insights.",
    image: 'assets/images/projects/diagramme_cake_scraping.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/cake_scraping' }
    ]
  }, 
  {
    type: 'project',
    title: 'Customer Churn Prediction',
    description: "Prédiction du taux d'attrition clients : analyse exploratoire (EDA) pour identifier les facteurs de désabonnement, développement et entraînement d'un modèle de classification machine learning.",
    image: 'assets/images/projects/churn.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla' }
    ]
  },
  {
    type: 'project',
    title: 'Sales Analysis Dashboard',
    description: "Analyse des ventes via SQL Server Management Studio pour l'extraction de données, connexion à Power BI et création d'un tableau de bord interactif de suivi des performances commerciales.",
    image: 'assets/images/projects/sales.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla' }
    ]
  }
];

// Skills Data
const SkillsData = [
  { category: 'Programmation', tags: ['Python', 'Java', 'Scala', 'R', 'Bash', 'SQL', 'NoSQL', 'Spark', 'Hadoop', 'Kafka', 'Pandas', 'Numpy', 'Seaborn', 'Scikit-learn', 'Tensorflow'] },
  { category: 'Bases de données', tags: ['MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Redis', 'Oracle', 'BigQuery', 'Snowflake', 'Azure Data Lake', 'DataBricks'] },
  { category: 'Data Visualisation', tags: ['Power BI', 'Tableau', 'Looker', 'Excel', 'Thinkcell', 'Superset', 'Streamlit', 'Dash', 'Metabase'] },
  { category: 'ETL & Orchestration', tags: ['Pentaho Data Integration', 'Talend Open Studio', 'Apache Airflow', 'dbt'] },
  { category: 'Cloud & DevOps', tags: ['Google Cloud', 'Azure', 'Docker', 'CI/CD', 'Git', 'Linux', 'Windows Server'] },
  { category: 'Certifications', tags: ['Applied Data Science Lab', 'Google Data Analytics Professional', 'IBM Machine Learning Professional'] },
  { category: 'Soft Skills', tags: ['Critical Thinking', 'Problem Solving', 'Teamwork', 'Business Analysis', 'Data Strategy', 'Customer Service'] },
  { category: 'Langues', tags: ['Français (Natif)', 'Anglais (B2)'] }
];

// Acknowledgements Data
const AcknowledgementsData = [];
