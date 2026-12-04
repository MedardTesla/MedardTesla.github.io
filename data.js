// Experience Data
// Each line of `description` becomes a bullet point. Markdown links [text](url) are supported.
const ExperiencesData = [
  {
    organization: "Université de Poitiers (Lomé, Togo)",
    role: "MSc Fundamental and Applied Mathematics",
    from_date: "2026",
    to_date: "Present",
    description: [
      "Relevant courses: integration and probability, statistics, mathematical modeling, advanced linear algebra, Python."
    ].join("\n")
  },
  {
    organization: "TOGOCOM - AXIAN Telecom",
    role: "Business Data Analyst",
    from_date: "Apr 2024",
    to_date: "Jul 2026",
    description: [
      "Designed, built, and maintained weekly, monthly, and ad hoc reporting models on commercial agency performance, providing detailed insights for teams and management.",
      "Analyzed and monitored customer conversion rates by agency, zone, and region, achieving a 15% improvement through in-depth analysis (PostgreSQL, Power BI, Python, statistics).",
      "Delivered key commercial performance metrics, including revenue (ARPU, ADU), survival rate, and active subscribers (RGS 30, 90) across agencies, zones, and regions.",
      "Implemented an automated reporting system for customer acquisition, highlighting a 20% increase in new acquisitions.",
      "Developed, managed, and automated interactive Power BI dashboards (War Room) for Sales & Distribution leadership, enabling 360° monitoring of business activities with high data availability.",
      "Automated product availability reporting across sales points, improving availability by 25% (Excel, SQL, Pentaho).",
      "Conducted sales force segmentation and ad hoc analyses, and supported commercial campaign management.",
      "Reduced reporting processing time by 30% through optimization and automation of workflows (SQL, Python)."
    ].join("\n")
  },
  {
    organization: "Microsoft",
    role: "Beta Microsoft Student Ambassador",
    from_date: "Sep 2023",
    to_date: "Present",
    description: [
      "Help other students, build strong technology communities, and develop technical and professional skills for the future.",
      "Competencies: Microsoft Azure, community engagement, leadership, event organizing."
    ].join("\n")
  },
  {
    organization: "Université de Lomé",
    role: "BSc Fundamental Mathematics",
    from_date: "2020",
    to_date: "2024",
    description: [
      "Relevant courses: linear and multilinear algebra, algebraic structures, algorithms, C and R programming, probability and statistics, measure and integration, Lp spaces."
    ].join("\n")
  }
];

// Typing effect roles
const TypingRoles = ['Data Analyst', 'Data Scientist', 'Data Engineer', 'AI Enthusiast', 'Problem Solver'];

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
// If a project has no image (or the image fails to load), a placeholder is rendered.
const PortfolioData = [
  // ── Projects ──────────────────────────────────────────────────────────────
  {
    type: 'project',
    title: 'Data Warehouse and Analytics',
    description: "A comprehensive data warehousing and analytics solution, from building a PostgreSQL data warehouse to generating actionable insights. Built as a portfolio project, it highlights industry best practices in data engineering and analytics.",
    image: 'assets/images/projects/data-warehouse.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/postgresql-data-warehouse-projet' }
    ]
  },
  {
    type: 'project',
    title: 'Cakes Scraping Pipeline',
    description: "An end-to-end data pipeline that extracts recipe data from cuisine-libre.org, orchestrates it with Apache Airflow, stores it in Azure Data Lake, transforms it with Azure Data Factory, queries it via Azure Synapse Analytics, and visualizes insights in Tableau.",
    image: 'assets/images/projects/diagramme_cake_scraping.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/cake_scraping' }
    ]
  },
  {
    type: 'project',
    title: 'Customer Churn Prediction',
    description: "Exploratory data analysis to identify the factors driving churn, then development and training of classification models (Logistic Regression, Random Forest, Gradient Boosting) to predict it (Python, Pandas, Scikit-learn, Seaborn, Matplotlib).",
    image: 'assets/images/projects/churn.svg',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/Customers-Churn-Prediction' }
    ]
  },
  {
    type: 'project',
    title: 'Household Segmentation',
    description: "Identification of U.S. households that struggle to obtain credit, then segmentation into groups for targeted outreach: exploratory analysis, K-Means clustering, PCA for dimensionality reduction, and interactive visualization (Plotly, Pandas, Scikit-learn, NumPy).",
    image: 'assets/images/projects/segmentation.svg',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/-Segmentation-des-menages-en-groupes' }
    ]
  }
];

// Skills Data
const SkillsData = [
  { category: 'Programming', tags: ['Python', 'R', 'SQL', 'NoSQL', 'Bash', 'Spark', 'OOP'] },
  { category: 'Databases', tags: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis', 'BigQuery', 'Snowflake', 'Azure Data Lake', 'Databricks'] },
  { category: 'Data Visualization', tags: ['Power BI', 'Tableau', 'Looker', 'Excel', 'think-cell', 'Superset', 'Streamlit', 'Dash', 'Metabase'] },
  { category: 'ETL & Orchestration', tags: ['Pentaho Data Integration', 'Talend Open Studio', 'Apache Airflow', 'dbt', 'ETL/ELT'] },
  { category: 'Machine Learning', tags: ['Scikit-learn', 'Classification', 'Clustering', 'PCA', 'Pandas', 'NumPy'] },
  { category: 'Cloud & DevOps', tags: ['Google Cloud', 'Azure', 'Docker', 'CI/CD', 'Git', 'Linux', 'Windows Server'] },
  { category: 'Mathematics', tags: ['Statistics', 'A/B Testing', 'Linear Algebra', 'Time Series'] },
  { category: 'Certifications', tags: ['Applied Data Science Lab', 'Google Data Analytics Professional', 'IBM Machine Learning Professional'] },
  { category: 'Soft Skills', tags: ['Critical Thinking', 'Problem Solving', 'Teamwork', 'Business Analysis', 'Data Strategy', 'Customer Service'] }
];

// Acknowledgements Data — the section is hidden while this list is empty.
// Example: { name: 'Jane Doe', url: 'https://www.linkedin.com/in/janedoe/' }
const AcknowledgementsData = [];
