// Generates the French and English résumé PDFs in assets/ from the content below.
// Usage: npm run cv        (needs Chrome/Chromium; set CHROME=/path/to/chrome if it is not found)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ASSETS = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const GH = 'https://github.com/MedardTesla';

const CV = {
  fr: {
    file: 'CV_Yendouboan_MINLEKIB.pdf',
    title: 'Data Analyst | Data Engineering & Machine Learning',
    place: 'France',
    h: { profile: 'Profil', exp: 'Expérience professionnelle', projects: 'Projets sélectionnés', edu: 'Formation', skills: 'Compétences', certs: 'Certifications', vol: 'Engagement', langs: 'Langues' },
    profile: "Data Analyst avec plus de deux ans d'expérience dans les télécoms, du SQL à l'automatisation des flux et aux tableaux de bord de direction. Actuellement en Master de mathématiques à l'Université de Poitiers, je renforce mes bases en probabilités et statistiques et construis des projets de data engineering et de machine learning de bout en bout.",
    exp: [{
      role: 'Business Data Analyst', org: 'TOGOCOM – AXIAN Telecom', url: 'https://togocom.tg/', place: 'Lomé, Togo', dates: '04/2024 – 07/2026',
      items: [
        "<b>Conversion client, +15 %</b> : analyse et suivi des taux par agence, zone et région pour cibler les actions d'amélioration (PostgreSQL, Python, Power BI).",
        "<b>Disponibilité des produits, +25 %</b> : automatisation du reporting des points de vente (SQL, Pentaho, Excel).",
        "<b>Temps de traitement des rapports, −30 %</b> : optimisation et automatisation des flux (SQL, Python).",
        "<b>War Room Ventes & Distribution</b> : développement et maintien des tableaux de bord Power BI interactifs utilisés par la direction pour le suivi de l'activité à 360°.",
        "<b>Acquisition client</b> : mise en place d'un reporting automatisé, qui a mis en évidence une hausse de 20 % des nouvelles acquisitions.",
        "Production des KPI commerciaux (ARPU, ADU, taux de survie, abonnés actifs RGS 30/90), segmentation de la force de vente et appui aux campagnes."
      ]
    }],
    projects: [
      { name: 'Data lakehouse distribué', url: `${GH}/DistributedDataLakehouse`, date: '2026', tech: 'MinIO, Iceberg, Nessie, Trino, dbt, Airflow, Docker', text: "Plateforme open source en architecture médaillon pour des données e-commerce réelles (Olist, env. 100 000 commandes)." },
      { name: 'Analyse vidéo de football', url: `${GH}/football_video_analysis`, date: '2025 – 2026', tech: 'PyTorch, YOLO, SigLIP, OpenCV, FastAPI, Docker', text: "Prototype qui transforme la vidéo d'un match en rapport : suivi des joueurs, identification des équipes, possession, contrôle du terrain." },
      { name: 'RAG local, sans framework', url: `${GH}/simple-rag-from-scratch`, date: '2026', tech: 'Python, NumPy, Ollama', text: "Questions-réponses sur documents en une cinquantaine de lignes : embeddings, similarité cosinus et LLM exécuté en local." },
      { name: 'Data warehouse CRM & ERP', url: `${GH}/postgresql-data-warehouse-projet`, date: '2025', tech: 'PostgreSQL, PL/pgSQL', text: "Intégration de deux systèmes sources dans un schéma en étoile (Bronze, Silver, Gold), avec contrôles qualité en SQL." },
      { name: "Prédiction de l'attrition client", url: `${GH}/Customers-Churn-Prediction`, date: '2023', tech: 'Scikit-learn, Pandas', text: "Comparaison de trois modèles sur des données télécoms ; la régression logistique détecte 71 % des départs (F1 : 0,62)." }
    ],
    edu: [
      { role: 'Master Mathématiques Fondamentales et Applications', org: 'Université de Poitiers', url: 'https://www.univ-poitiers.fr/', place: 'France', dates: '2026 – en cours', text: 'Intégration et probabilités, statistiques, modélisation mathématique, algèbre linéaire avancée, Python.' },
      { role: 'Licence Mathématiques Fondamentales', org: 'Université de Lomé', url: 'https://univ-lome.tg/', place: 'Togo', dates: '2020 – 2024', text: 'Probabilités et statistiques, mesure et intégration, algèbre, algorithmique, programmation C et R.' }
    ],
    skills: [
      ['Langages', 'SQL, Python (Pandas, NumPy), R, Bash'],
      ['Visualisation', 'Power BI, Tableau, Looker, Excel, Superset, Metabase, Streamlit, Dash'],
      ['Data engineering', 'Airflow, dbt, Spark, Pentaho, Talend, Docker, Git, CI/CD, Linux'],
      ['Bases & cloud', 'PostgreSQL, SQL Server, MySQL, MongoDB, Redis, BigQuery, Snowflake, Databricks, Azure, Google Cloud'],
      ['Statistiques & ML', 'Scikit-learn, classification, clustering, ACP, tests A/B, séries temporelles']
    ],
    vol: "<b>Beta Microsoft Student Ambassador</b> (depuis 09/2023) : accompagnement d'étudiants, animation de communauté et organisation d'événements autour d'Azure.",
    langs: 'Français (langue maternelle), anglais professionnel (B2)'
  },
  en: {
    file: 'CV_Yendouboan_MINLEKIB_EN.pdf',
    title: 'Data Analyst | Data Engineering & Machine Learning',
    place: 'France',
    h: { profile: 'Profile', exp: 'Professional experience', projects: 'Selected projects', edu: 'Education', skills: 'Skills', certs: 'Certifications', vol: 'Volunteering', langs: 'Languages' },
    profile: "Data Analyst with over two years of experience in telecoms, from SQL analysis to workflow automation and executive dashboards. Currently studying for a Master's in mathematics at Université de Poitiers, strengthening my grounding in probability and statistics while building end-to-end data engineering and machine learning projects.",
    exp: [{
      role: 'Business Data Analyst', org: 'TOGOCOM – AXIAN Telecom', url: 'https://togocom.tg/', place: 'Lomé, Togo', dates: '04/2024 – 07/2026',
      items: [
        "<b>Customer conversion, +15%</b>: analyzed and tracked rates by agency, zone and region to target improvements (PostgreSQL, Python, Power BI).",
        "<b>Product availability, +25%</b>: automated reporting across points of sale (SQL, Pentaho, Excel).",
        "<b>Report processing time, −30%</b>: optimized and automated data workflows (SQL, Python).",
        "<b>Sales & Distribution War Room</b>: built and maintained the interactive Power BI dashboards used by leadership for a 360° view of the business.",
        "<b>Customer acquisition</b>: set up automated reporting, which highlighted a 20% increase in new acquisitions.",
        "Delivered commercial KPIs (ARPU, ADU, survival rate, RGS 30/90 active subscribers), sales force segmentation and campaign support."
      ]
    }],
    projects: [
      { name: 'Distributed data lakehouse', url: `${GH}/DistributedDataLakehouse`, date: '2026', tech: 'MinIO, Iceberg, Nessie, Trino, dbt, Airflow, Docker', text: 'Open-source platform with a medallion architecture for real e-commerce data (Olist, about 100,000 orders).' },
      { name: 'Football video analysis', url: `${GH}/football_video_analysis`, date: '2025 – 2026', tech: 'PyTorch, YOLO, SigLIP, OpenCV, FastAPI, Docker', text: 'Prototype that turns match footage into a report: player tracking, team identification, possession and pitch control.' },
      { name: 'Local RAG, no framework', url: `${GH}/simple-rag-from-scratch`, date: '2026', tech: 'Python, NumPy, Ollama', text: 'Document question answering in about 50 lines: embeddings, cosine similarity and an LLM running locally.' },
      { name: 'CRM & ERP data warehouse', url: `${GH}/postgresql-data-warehouse-projet`, date: '2025', tech: 'PostgreSQL, PL/pgSQL', text: 'Integrated two source systems into a star schema (Bronze, Silver, Gold), with SQL data quality checks.' },
      { name: 'Customer churn prediction', url: `${GH}/Customers-Churn-Prediction`, date: '2023', tech: 'Scikit-learn, Pandas', text: 'Compared three models on telecom data; logistic regression catches 71% of churners (F1: 0.62).' }
    ],
    edu: [
      { role: "Master's in Fundamental and Applied Mathematics", org: 'Université de Poitiers', url: 'https://www.univ-poitiers.fr/', place: 'France', dates: '2026 – present', text: 'Integration and probability, statistics, mathematical modeling, advanced linear algebra, Python.' },
      { role: 'BSc Fundamental Mathematics', org: 'Université de Lomé', url: 'https://univ-lome.tg/', place: 'Togo', dates: '2020 – 2024', text: 'Probability and statistics, measure and integration, algebra, algorithms, C and R programming.' }
    ],
    skills: [
      ['Programming', 'SQL, Python (Pandas, NumPy), R, Bash'],
      ['Visualization', 'Power BI, Tableau, Looker, Excel, Superset, Metabase, Streamlit, Dash'],
      ['Data engineering', 'Airflow, dbt, Spark, Pentaho, Talend, Docker, Git, CI/CD, Linux'],
      ['Databases & cloud', 'PostgreSQL, SQL Server, MySQL, MongoDB, Redis, BigQuery, Snowflake, Databricks, Azure, Google Cloud'],
      ['Statistics & ML', 'Scikit-learn, classification, clustering, PCA, A/B testing, time series']
    ],
    vol: '<b>Beta Microsoft Student Ambassador</b> (since 09/2023): supporting students, building community and organizing events around Azure.',
    langs: 'French (native), English (professional, B2)'
  }
};

const CERTS = [
  ['Applied Data Science Lab', 'https://www.credly.com/badges/43729c61-5c3a-4a98-b567-9a4fa4eaf45d/public_url'],
  ['Google Data Analytics Professional', 'https://drive.google.com/drive/folders/15ogFgtftsYtQ5asCkJ7Zh0eGgE2ng-vj?usp=sharing'],
  ['IBM Machine Learning Professional', 'https://coursera.org/share/6e05962fe9d31738e7e89dd585215978']
];

const CSS = `
@page { size: A4; margin: 10mm 14mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
/* calt off: Inter's contextual glyphs for + ( ) – are lost when software extracts the PDF text. */
body { font: 8.9pt/1.36 Inter, Carlito, Arial, sans-serif; font-feature-settings: "calt" 0; color: #1d2328; }
a { color: inherit; text-decoration: none; }
h1 { font-size: 20pt; line-height: 1.15; font-weight: 700; letter-spacing: -.015em; }
.title { font-size: 10.5pt; font-weight: 600; color: #12734b; margin: 1pt 0 3pt; }
.contact { color: #414a51; }
h2 { font-size: 10.5pt; font-weight: 700; color: #12734b; border-bottom: .6pt solid #b9c6bf; padding-bottom: 1.5pt; margin: 6.5pt 0 3pt; }
.row { display: flex; justify-content: space-between; gap: 10pt; }
.row > :last-child { white-space: nowrap; color: #414a51; }
h3 { font-size: 9.2pt; font-weight: 600; }
h3 span { font-weight: 400; }
ul { padding-left: 11pt; margin-top: 2pt; }
li { margin-bottom: 1.2pt; }
li::marker { color: #12734b; }
b { font-weight: 600; }
.entry { break-inside: avoid; }
.entry + .entry { margin-top: 3.5pt; }
.tech { color: #414a51; }
.skills { display: grid; grid-template-columns: 86pt 1fr; row-gap: 1.2pt; }
.skills dt { font-weight: 600; }
.project h3 a, .certs a { text-decoration: underline; text-decoration-color: #9db3a8; text-underline-offset: 2pt; }
`;

// "&" is the only special character the plain-text content uses; <b> is intentional.
const esc = s => s.replace(/&/g, '&amp;');
const entry = (e, body) => `<div class="entry"><div class="row"><h3>${esc(e.role)}<span>, <a href="${e.url}">${esc(e.org)}</a>, ${e.place}</span></h3><div>${e.dates}</div></div>${body}</div>`;

const page = (lang, c) => `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8">
<title>${lang === 'fr' ? 'CV' : 'Résumé'} – Yendouboan MINLEKIB – Data Analyst</title><style>${CSS}</style></head><body>
<header><h1>Yendouboan MINLEKIB</h1><p class="title">${esc(c.title)}</p>
<p class="contact">${c.place} | <a href="tel:+22890751390">+228 90 75 13 90</a> | <a href="mailto:minlekibyendouboan@gmail.com">minlekibyendouboan@gmail.com</a><br>
<a href="https://medardtesla.github.io/">medardtesla.github.io</a> | <a href="https://www.linkedin.com/in/yminlekib/">linkedin.com/in/yminlekib</a> | <a href="${GH}">github.com/MedardTesla</a></p></header>
<h2>${c.h.profile}</h2><p>${esc(c.profile)}</p>
<h2>${c.h.exp}</h2>${c.exp.map(e => entry(e, `<ul>${e.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`)).join('')}
<h2>${c.h.projects}</h2>${c.projects.map(p => `<div class="entry project"><div class="row"><h3><a href="${p.url}">${esc(p.name)}</a><span class="tech"> (${esc(p.tech)})</span></h3><div>${p.date}</div></div><p>${esc(p.text)}</p></div>`).join('')}
<h2>${c.h.edu}</h2>${c.edu.map(e => entry(e, `<p>${esc(e.text)}</p>`)).join('')}
<h2>${c.h.skills}</h2><dl class="skills">${[...c.skills, [c.h.langs, c.langs]].map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
<h2>${c.h.certs}</h2><p class="certs">${CERTS.map(([n, u]) => `<a href="${u}">${n}</a>`).join(' | ')}</p>
<h2>${c.h.vol}</h2><p>${esc(c.vol)}</p>
</body></html>`;

const chrome = [process.env.CHROME, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));
if (!chrome) throw new Error('Chrome not found: set CHROME=/path/to/chrome');

const tmp = mkdtempSync(join(tmpdir(), 'cv-'));
try {
  for (const [lang, c] of Object.entries(CV)) {
    const html = join(tmp, `${lang}.html`);
    writeFileSync(html, page(lang, c));
    execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer',
      `--print-to-pdf=${join(ASSETS, c.file)}`, pathToFileURL(html).href], { stdio: 'pipe', timeout: 45000 });
    const pages = readFileSync(join(ASSETS, c.file), 'latin1').match(/\/Type\s*\/Page\b/g)?.length;
    if (pages !== 1) throw new Error(`assets/${c.file} has ${pages} pages, expected 1: shorten the content`);
    console.log(`assets/${c.file}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
