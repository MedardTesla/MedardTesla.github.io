// Experience Data
const ExperiencesData = [
  {
    organization: "TOGOCOM - AXIAN Telecom",
    role: "Business Data Analyst",
    from_date: "Avr 2024",
    to_date: "Present",
    description:
      "● Designed, built, and maintained robust weekly, monthly, and ad hoc reporting models on commercial agency performance, providing detailed insights for teams and management\n● Analyzed and monitored customer conversion rates by agency, zone, and region, achieving a 15% improvement through in-depth analysis (PostgreSQL, Power BI, Python, statistics)\n● Delivered key commercial performance metrics, including revenue (ARPU, ADU), survival rate, and active subscribers (RGS 30, 90) across agencies, zones, and regions.\n● Implemented an automated reporting system for customer acquisition, highlighting a 20% increase in new acquisitions.\n● Developed, managed, and automated interactive Power BI dashboards (War Room) for Sales & Distribution leadership, enabling 360° monitoring of business activities with high data availability.\n● Automated product availability reporting across sales points, improving availability by 25% (Excel, SQL, Pentaho).\n ● Conducted sales force segmentation, ad hoc analyses, and supported commercial campaign management. \n ● Reduced reporting processing time by 30% through optimization and automation of workflows (SQL, Python)."
  },
  {
    organization: "MICROSOFT",
    role: "Beta Microsoft Student Ambassador",
    from_date: "Sep 2023",
    to_date: "Présent",
    description:
      `● help other students, create strong technological communities and acquire technical and professional skills 
        for the future\n●   Competency: Microsoft Azure, Community Engagement - Leadership, Event Organizing.`
  },
  {
    organization: "Université de Lomé",
    role: "BSc Fundamental Mathematics",
    from_date: "2020",
    to_date: "2024",
    description:
      `● Relevant Courses : Linear and multilinear algebra, Algebra structure | Algorithms | C, R Programming | Probability, Statistics | 
      Measurement and integration, Lp space `
  }
];

// Typing effect roles
const TypingRoles = ['Data Analyst', 'Data Scientist', 'Data engineer', 'AI enthusiast', 'Problem solver'];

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
    description: "Exploratory data analysis (EDA) to identify factors influencing churn,development and training of a classification model (Logistic Regression, Random Forest, or Gradient Boosting) for churn prediction (Python, Pandas, Scikit-learn, Seaborn, Matplotlib).",
    image: 'assets/images/projects/churn.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/Customers-Churn-Prediction' }
    ]
  },
  {
    type: 'project',
    title: 'Segmentation of households into groups',
    description: "Identify U.S. households that have difficulty obtaining credit, then segment these households into groups for targeted outreach: Exploratory data analysis, use of Kmeans algorithm to segment my data into clusters segment my data into clusters, use PCA to reduce the dimension of my data and then visualize it with Plotly (Plotly, Pandas, Sklearn, Numpy) .",
    image: 'assets/images/projects/sales.png',
    links: [
      { type: 'github', url: 'https://github.com/MedardTesla/-Segmentation-des-menages-en-groupes' }
    ]
  }
];
 
// Skills Data
const SkillsData = [
  { category: 'Programming', tags: ['Python', 'R', 'Bash', 'SQL', 'NoSQL', 'Spark',  'AI', 'ETL/ELT' , 'OOP', 'Linux terminal'] },
  { category: 'Data base', tags: ['MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Redis',  'BigQuery', 'Snowflake', 'Azure Data Lake', 'DataBricks'] },
  { category: 'Data Visualization', tags: ['Power BI', 'Tableau', 'Looker', 'Excel', 'Thinkcell', 'Superset', 'Streamlit', 'Dash', 'Metabase'] },
  { category: 'ETL & Orchestration', tags: ['Pentaho Data Integration', 'Talend Open Studio', 'Apache Airflow', 'dbt'] },
  { category: 'Cloud & DevOps', tags: ['Google Cloud', 'Azure', 'Docker', 'CI/CD', 'Git', 'Linux', 'Windows Server'] },
  { category: 'Mathematics', tags: ['Statistics', 'A/B Testing', 'Linear algebra', 'Time series'] },
  { category: 'Certifications', tags: ['Applied Data Science Lab', 'Google Data Analytics Professional', 'IBM Machine Learning Professional'] },
  { category: 'Soft Skills', tags: ['Critical Thinking', 'Problem Solving', 'Teamwork', 'Business Analysis', 'Data Strategy', 'Customer Service'] }
];

// Acknowledgements Data
const AcknowledgementsData = [];
