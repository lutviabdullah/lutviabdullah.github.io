/* ==========================================================================
   Lutvi Abdullah (Upi) — Portfolio Interactivity
   - Pastel Light / Dark Theme Toggle (defaults to Light, persisted in localStorage)
   - Bilingual EN / ID Switcher
   - Editorial Case Study Modal Reader
   - Complete Project Archive Filter & Notion Library Hydration
   ========================================================================== */

(() => {
  "use strict";

  /* ---------- 1. Case Study Details for Flagship Cards ---------- */
  const CASE_STUDIES = {
    "sales-funnel": {
      kicker: "SQL & Funnel Analytics · PostgreSQL × Looker Studio",
      title: "E-Commerce Sales Funnel Analytics",
      period: "Dec 2026",
      org: "E-Commerce Analytics Portfolio",
      role: "SQL & Data Visualization Analyst",
      team: "1 person",
      overview:
        "End-to-end funnel analysis of 5,000 unique visitors tracking view-to-purchase drop-offs, conversion velocity, and channel ROI using PostgreSQL, a multi-tab Google Sheets staging workbook (funnel_data), and an interactive pastel Looker Studio dashboard.",
      findings: [
        "Overall funnel performance: 5,000 visitors, 826 purchases, 16.52% conversion rate, $87,975.11 gross revenue (~$17.60 revenue/visitor), $106.51 AOV, and 13.47 min average journey time.",
        "Primary bottleneck sits at Page View to Add to Cart (~68.9% drop-off), while checkout completion stays strong (91.88% from Payment Info to Purchase).",
        "Channel ROI divergence: email converts at 33.91% (62.45% cart rate, 177 orders), paid_ads leads cart-to-buy (56.98%, 204 orders), organic drives volume (343 orders, 41.5% share), and social lags in view-to-cart intent (13.59%, 6.93% overall conv.) despite 51.00% cart-to-buy parity."
      ],
      attachments: [
        "PostgreSQL Funnel Queries (lutviabdullah/SQL)",
        "Google Sheets Staging Workbook (funnel_data)",
        "Interactive Pastel Looker Studio Dashboard"
      ],
      links: [
        {
          label: "Open Looker Studio Dashboard",
          url: "https://lookerstudio.google.com/reporting/15f93cb3-831e-4421-878b-ae1414df0bf8/page/HZ6FG",
          primary: true
        },
        {
          label: "View SQL on GitHub",
          url: "https://github.com/lutviabdullah/SQL",
          primary: false
        },
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/E-Commerce-Sales-Funnel-44169d3a6f4480b0bfcce9faf36922ef",
          primary: false
        }
      ]
    },
    "neuro-dementia": {
      kicker: "Computational Neuroscience · R & lme4",
      title: "Dual-Cohort Dementia Predictive Analytics (OASIS)",
      period: "Dec 2026",
      org: "Washington University ADRC (OASIS-1 & OASIS-2)",
      role: "Computational Neuroscience & ML Researcher",
      team: "1 person",
      overview:
        "Audited a baseline dementia classification template for data leakage and rebuilt it into a leakage-free, reproducible neuroimaging workflow in R across 608 labeled MRI scans spanning OASIS-1 and OASIS-2, adding longitudinal brain atrophy modeling with lme4.",
      findings: [
        "Subject-grouped 5-fold cross-validation and in-fold imputation eliminated +0.075 Random Forest AUC leakage (0.919 naive vs. 0.844 grouped) and removed cross-cohort overlap (6 exact, 23 near-identical matches).",
        "Leakage-free Logistic Regression led OASIS-2 at 0.898 AUC (95% CI [0.868, 0.929]), 0.820 accuracy, and 0.128 Brier score, beating GBM (0.855) and Random Forest (0.844). Removing MMSE isolated structural MRI/demographics signal at 0.758 (OASIS-2) and 0.789 (OASIS-1).",
        "Longitudinal lme4 modeling (373 scans, 150 subjects) showed converted participants were indistinguishable at baseline (offset −0.00302, p = 0.72) yet lost normalized whole-brain volume (nWBV) nearly 2× faster per year (−0.0059/yr vs. −0.0033/yr; interaction p = 8.06×10⁻⁴)."
      ],
      attachments: [
        "Dementia_Predictive_Analytics_OASIS.Rmd & HTML",
        "OASIS_Dementia_Neuroscience_Deck.pdf",
        "dementia_all_plots.pdf"
      ],
      links: [
        {
          label: "View Repository on GitHub",
          url: "https://github.com/lutviabdullah/neuroscience-machine-learning",
          primary: true
        },
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/Computational-Neuroscience-44169d3a6f44805693c0d1a49dcc9978",
          primary: false
        }
      ]
    },
    "merl-governance": {
      kicker: "Data Governance & Policy · Rakamin Academy",
      title: "MERL – Data Governance Specialist Project",
      period: "1 Aug – 11 Sep 2026",
      org: "Rakamin Academy",
      role: "Data Governance Specialist Intern · Business Analysis",
      team: "5 people",
      overview:
        "Designed an end-to-end Monitoring, Evaluation, Research, and Learning (MERL) governance framework grounded in DAMA-DMBOK to standardize program evaluation and surface quality risks across multi-program learning cohorts.",
      findings: [
        "Audited and structured 428 participant feedback records across learning formats with schema validation and audit logs.",
        "Built a RACI responsibility matrix for Data & Learning teams alongside role-based access controls (RBAC) and a unified metadata dictionary.",
        "Surfaced a key gap in an early-warning Google Sheets dashboard: strong overall recommendation (9.15/10) contrasted with lower in-person clarity (2.57/5) and webinar practical application (2.88/5)."
      ],
      attachments: [
        "Data Governance Specialist_Lutvi Abdullah.pdf",
        "Interactive Multi-Program Governance Dashboard - Lutvi Abdullah.xlsx",
        "datarakamin.ipynb"
      ],
      links: [
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/MERL-Data-Governance-Specialist-Project-3de69d3a6f44808ba272ea6173abd002?pvs=25",
          primary: true
        }
      ]
    },
    "super-indo": {
      kicker: "Sustainability & Circular Economy · Lion Super Indo HQ",
      title: "Sustainability Analyst at Super Indo",
      period: "8 Oct 2023 – 3 Mar 2025",
      org: "Head Office of Super Indo (Lion Super Indo)",
      role: "Consultant – Sustainability Analyst",
      team: ">500 colleagues",
      overview:
        "Defined ESG program requirements and tracking workflows for the Pilah Sampah waste-sorting initiative and National Waste Campaign across Lion Super Indo headquarters.",
      findings: [
        "Reported a 40% reduction in plastic waste over six months during the tracked campaign period.",
        "Coordinated participation and operational data collection with HR, HRIS, and corporate communications across >500 head-office colleagues.",
        "Translated waste-diversion metrics into executive reporting decks and internal behavior-change recommendations."
      ],
      attachments: ["Nat_Campaign (Google Drive PDF)"],
      links: [
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/Sustainability-Analyst-at-Super-Indo-21c69d3a6f448278944d01e7a9ac610e?pvs=25",
          primary: true
        },
        {
          label: "National Campaign PDF",
          url: "https://drive.google.com/file/d/1lrLTvaxEj9GLlIpTURSrXQ4b4nHwYm_k/view",
          primary: false
        }
      ]
    },
    "kola-borasi": {
      kicker: "ESG Strategy & Cross-Border Trade · PT Kola Borasi",
      title: "ESG Specialist & Circular Economy Strategist",
      period: "2024 – 2026",
      org: "PT Kola Borasi",
      role: "ESG Specialist & Business Analyst",
      team: "2 people",
      overview:
        "Aligned cross-border import/export operational workflows with CSR initiatives, environmental compliance, circular economy standards, and IFRS S1 sustainability disclosures.",
      findings: [
        "Coordinated 22 Malaysian and 45 Indonesian stakeholders within a broader 320+ stakeholder project network.",
        "Reviewed and updated safe working procedures to support 100% reported environmental compliance across tracked obligations.",
        "Tracked 70% alignment on IFRS S1 green finance and carbon reporting indicators using Python, SQL, and Excel."
      ],
      attachments: ["Mini Case_Analyst — ESG Initiatives (Google Drive PDF)"],
      links: [
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/ESG-Specialist-Circular-Strategis-at-PT-Kola-Borasi-a7d69d3a6f448386b709019d95eb841b?pvs=25",
          primary: true
        },
        {
          label: "ESG Initiatives PDF",
          url: "https://drive.google.com/file/d/1Jkx-pMk-9P5zxOU-tiYV87248OSaMiG0/view",
          primary: false
        }
      ]
    },
    "canteen-sql": {
      kicker: "SQL & POS Analytics · Food & Beverage",
      title: "Canteen Sales & POS Exploratory SQL Analysis",
      period: "Aug 2025 – May 2026 (Sep 2026)",
      org: "Food & Beverages",
      role: "Business Analyst",
      team: "1 person",
      overview:
        "Built Databricks SQL analytical queries and an interactive operational dashboard across 10 months of canteen point-of-sale data to inform menu mix, inventory planning, and payment operations.",
      findings: [
        "Analyzed 30,000+ POS transactions totaling Rp237.7 million in canteen revenue across 10 months.",
        "Identified QRIS as the dominant payment rail (~70% of total revenue with higher average transaction value than cash).",
        "Ranked core revenue-driving SKUs led by tahu bakso, tahu bakso balado, and crispy sandwiches for inventory prioritization."
      ],
      attachments: ["Food_Canteen Dasboard 2026-10-10 11_36.pdf"],
      links: [
        {
          label: "Open Databricks SQL Query",
          url: "https://dbc-9705a9bc-09e5.cloud.databricks.com/editor/queries/1586581741834038?o=7474655614162737",
          primary: true
        },
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/SQL-Analytics-EDA-Food-Canteen-Transaction-3ee69d3a6f4480c9ae57e5d5c2af3e59?pvs=25",
          primary: false
        }
      ]
    },
    "cx-ecommerce": {
      kicker: "Customer Experience & E-Commerce · Decision Analytics",
      title: "10-City Customer Experience & E-Commerce Performance",
      period: "1 – 11 Sep 2026",
      org: "Private Sector & E-Commerce",
      role: "Policy Analyst & Business Analyst",
      team: "1 person",
      overview:
        "Paired two exploratory decision-analytics studies: a 10-city customer satisfaction & churn-risk diagnostic and an e-commerce margin, upselling, and marketing-channel evaluation.",
      findings: [
        "CX Study (2.84/5 avg rating): Flagged Yogyakarta as high-revenue churn risk (Rp80M+ revenue, 2.00 rating, −80.0 NPS), while Denpasar (+28.6), Jakarta (+16.7), and Depok (+12.5) led net sentiment.",
        "E-Commerce Study (Rp150,000 baseline AOV): Sports led with Rp12.44M at ~25% margin; Instagram Ads generated 84 orders while email/WhatsApp delivered ~26% margin.",
        "Combined correlation matrices, revenue-satisfaction quadrants, profit classification (55% accuracy), ARIMA daily revenue forecasting, and Apriori bundling proposals."
      ],
      attachments: [
        "CX_Analytics_Lutvi Abdullah_compressed.pdf",
        "cx.analytics.ipynb",
        "E-Commerce - Performance Analytics -compressed.pdf",
        "performance.analytics.ipynb"
      ],
      links: [
        {
          label: "CX Analytics (Notion)",
          url: "https://trail-syringa-042.notion.site/Customer-Experience-Using-EDA-Analytics-3e469d3a6f44800c8a0bf4ef1b5f5beb?pvs=25",
          primary: true
        },
        {
          label: "E-Commerce EDA (Notion)",
          url: "https://trail-syringa-042.notion.site/Performance-Analytics-EDA-Decision-Analytics-3e469d3a6f4480ac8047d1c1dea87b08?pvs=25",
          primary: false
        },
        {
          label: "Performance PDF (Drive)",
          url: "https://drive.google.com/file/d/1TLQZMw9qh-AsUOTgSp2rNQ5r9an4CU5y/view",
          primary: false
        }
      ]
    },
    "ml-sales": {
      kicker: "Time-Series Forecasting · E-Commerce",
      title: "Machine Learning – Sales Performance Forecasting",
      period: "17 Oct 2026",
      org: "AI & Machine Learning Study",
      role: "Data & Forecasting Analyst",
      team: "1 person",
      overview:
        "Benchmarked classical and seasonal time-series forecasting models on 2021–2025 e-commerce sales data to generate 12-month operational revenue forecasts for 2026.",
      findings: [
        "Multiplicative Holt–Winters achieved 2.20% MAPE, Rp7.66M MAE, and Rp11.94M RMSE on holdout evaluation.",
        "Outperformed Seasonal Naive (MAE Rp29.95M) by 74% and Naive baseline (MAE Rp41.98M) by 82%.",
        "Produced a 12-month 2026 planning trajectory accounting for multiplicative seasonal peaks."
      ],
      attachments: ["Notion Time-Series Benchmarking Report"],
      links: [
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/Machine-Learning-Sales-Performance-3fc69d3a6f44804482b8dbb6fb4b39c1?pvs=25",
          primary: true
        }
      ]
    },
    "ml-food-systems": {
      kicker: "Climate Policy & Panel Data · Sustainability",
      title: "Machine Learning – Food Systems & Carbon Intensity",
      period: "17 Oct 2026",
      org: "Climate & Sustainability Analytics",
      role: "Policy & Data Researcher",
      team: "1 person",
      overview:
        "Analyzed 35 years of longitudinal agricultural economic and emissions data across 7 Australian jurisdictions (NSW, NT, QLD, SA, TAS, VIC, WA) with projections through 2029.",
      findings: [
        "Evaluated 245 region-year panel observations spanning 1990–2024.",
        "Documented strong economic-emissions decoupling: farm income grew +144.0% (3,825.21 to 9,331.93 AUD units) while emissions declined −10.1% (87.36 to 78.55 MtCO₂e).",
        "Quantified a −63.1% reduction in agricultural carbon intensity with forward trajectories modeled through 2029."
      ],
      attachments: ["foodpolicy.ipynb", "ML -Food Systems - Lutvi Abdullah.pdf"],
      links: [
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/Machine-Learning-Food-Systems-3fc69d3a6f4480368740ed6f4f362303?pvs=25",
          primary: true
        }
      ]
    },
    "ml-diabetes": {
      kicker: "Public Health Predictive Analytics · scikit-learn",
      title: "Machine Learning in Health Predictive Analytics (Diabetes SVM)",
      period: "16 – 17 Sep 2026",
      org: "Health Predictive Modeling",
      role: "Health Analyst",
      team: "1 person",
      overview:
        "Built a reproducible diabetes risk classification pipeline on the PIMA dataset (768 patient records, 8 clinical features) with explicit data-quality diagnostics and single-row inference.",
      findings: [
        "Diagnosed zero-encoded missing clinical fields, skewed insulin distributions, and class separation led by glucose (0.98) and BMI (0.61).",
        "Standardized inputs with StandardScaler and trained a Linear SVM on a stratified 614/154 split.",
        "Achieved 77.27% test-set accuracy (119/154 correct) and 78.66% training accuracy, beating the 65.10% majority baseline."
      ],
      attachments: ["Diabetes_Prediction_Machine_Learning.ipynb"],
      links: [
        {
          label: "View GitHub Repository",
          url: "https://github.com/lutviabdullah/MLDiabetes",
          primary: true
        },
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/Machine-Learning-in-Health-Predictive-Analytics-3e469d3a6f448036afc1e0549e3bc3d8?pvs=25",
          primary: false
        }
      ]
    },
    "nutrition-psychology": {
      kicker: "Nutritional Epidemiology & BI · Research Center",
      title: "Food, Nutrition & Psychological Outcomes in Adults",
      period: "2025",
      org: "Research Center",
      role: "Researcher",
      team: "2 people",
      overview:
        "Consolidated dietary intake datasets into Power BI, standardized portion measurements, and architected an analytical star schema linking nutrition profiles to adult mental health indicators.",
      findings: [
        "Mapped macronutrient and micronutrient composition across food categories (identifying beef at 16.14% of the reported cholesterol distribution).",
        "Proposed a normalized star-schema model connecting dietary records with PHQ-9, GAD-7, and cognitive assessments.",
        "Built multi-tool pipelines spanning Power BI, Excel, SQL Server, Dataverse, and Python."
      ],
      attachments: [
        "Food Diet - Data Analyze Viz.pdf",
        "Food & Nutrition Portfolio in Nutrition and Health.pdf",
        "Nutrition_Policy (Google Drive PDF)"
      ],
      links: [
        {
          label: "Open Notion Case Study",
          url: "https://trail-syringa-042.notion.site/Relationship-Between-Food-Nutrition-To-Psychology-Effect-on-Human-Adult-3d969d3a6f4480eca202c45d268ce0d2?pvs=25",
          primary: true
        },
        {
          label: "Nutrition Policy Brief (Drive)",
          url: "https://drive.google.com/file/d/1KSEtdVxZEE4Qqdxe_v3KsGB2zY6RO7D8/view",
          primary: false
        }
      ]
    },
    "sales-loyalty": {
      kicker: "Regression & Customer Loyalty · E-Commerce & F&B",
      title: "Sales Strategy (OLS) & Coffee Shop Loyalty Process Analysis",
      period: "1 – 11 Sep 2026",
      org: "E-Commerce & Coffee Shop X",
      role: "Business Analyst",
      team: "1 person (OLS) · 5 people (CSA)",
      overview:
        "Combined 36-month e-commerce econometric modeling with a 2023–2025 coffee shop customer loyalty and menu preference study to connect marketing and retention levers directly to revenue.",
      findings: [
        "E-Commerce OLS Study: Website visits correlated at r = 0.924 with sales (ad spend r = 0.73); ~19% annual growth (US$130k to >US$225k) and US$4,530 monthly lift per promoted product.",
        "Coffee Shop CSA Study: Visit frequency correlated at r = 0.88 with total customer revenue.",
        "Designed frequency-based loyalty tiers, checkout bundles, and VIP promotions targeting 5–8% lower wasted discounts, 10–15% higher spend/visit, and 20–25% 12-month CLV lift."
      ],
      attachments: [
        "Strategic Business - E-Commerce & Sales _compressed.pdf",
        "BI.Analytics.ipynb",
        "Coffee_Shop - Lutvi Data Story Telling.pdf"
      ],
      links: [
        {
          label: "Sales OLS Strategy (Notion)",
          url: "https://trail-syringa-042.notion.site/Sales-Analytics-EDA-Strategy-Decision-3e769d3a6f448082bff1d1cd348e59cf?pvs=25",
          primary: true
        },
        {
          label: "Coffee Shop CSA (Notion)",
          url: "https://trail-syringa-042.notion.site/CSA-Business-Process-Analysis-3dd69d3a6f44802c884bc3b839542840?pvs=25",
          primary: false
        }
      ]
    }
  };

  /* ---------- 2. Bilingual Copy Dictionary (EN / ID) ---------- */
  const I18N = {
    en: {
      "nav.work": "Work",
      "nav.projects": "Projects",
      "nav.journey": "Experience",
      "nav.stack": "Tech stack",
      "nav.contact": "Contact",
      "hero.eyebrow": "HEALTH & SUSTAINABILITY DATA SCIENTIST · DECISION INTELLIGENCE · ESG & POLICY",
      "hero.h1": "hi, i’m upi.",
      "hero.statement": "I bridge biomedical sciences, public health, policy, and the circular economy with predictive analytics and decision intelligence.",
      "hero.intro": "I’m Lutvi Abdullah (Upi), progressing from Data & Business Intelligence Analyst to Health & Sustainability Data Scientist specializing in predictive analytics, decision intelligence, and behavioral systems. Trained in Information Systems at Cakrawala University and Climate & Policy Technology at Singapore Management University.",
      "hero.ctaPrimary": "View my work",
      "hero.ctaSecondary": "Notion portfolio",
      "hero.availability": "Based in Jakarta, Indonesia · Open to Health & Sustainability Data Science, Policy & ESG collaborations",
      "aside.label": "Impact at a glance",
      "aside.summary": "Quantified health, enterprise wellness, environmental, and predictive analytics outcomes across rural and urban settings.",
      "aside.kpi1": "Stakeholders engaged",
      "aside.kpi2": "Org. waste reduced",
      "aside.kpi3": "Analytics & ML studies",
      "aside.footnote": "91% engagement & 93% satisfaction across an IDR 1.5B wellness portfolio (600+ participants), 88% malnutrition remediation via MERL, and 500+ households mobilized in Greater Jakarta.",
      "acc.eyebrow": "Selected outcomes",
      "acc.h2": "measurable decisions, not just dashboards.",
      "acc.lead": "Quantified results from sustainability programs, data governance implementations, and predictive modeling studies.",
      "work.eyebrow": "Selected professional & consulting work",
      "work.h2": "governance, sustainability & operational analytics.",
      "work.lead": "Applied engagements across data governance, circular economy compliance, retail waste reduction, POS analytics, and customer experience.",
      "proj.eyebrow": "Selected data science, ML & research",
      "proj.h2": "forecasting, clinical modeling & econometrics.",
      "proj.lead": "End-to-end studies combining Python, SQL, Power BI, and statistical modeling across e-commerce, climate food systems, health, and nutrition.",
      "archive.eyebrow": "Complete repository",
      "archive.h3": "all projects, dashboards & decks.",
      "archive.docsLabel": "Selected Work PDFs (Google Drive)",
      "archive.learnLabel": "Learn Data Analytics (Curated Playlists)",
      "archive.libraryLabel": "Library: Data Analytics & Game Theory",
      "journey.eyebrow": "Professional journey",
      "journey.h2": "bridging analytics, policy & sustainability.",
      "journey.lead": "Experience spanning data governance, cross-border ESG strategy, corporate circularity, and public health analytics in Jakarta.",
      "stack.eyebrow": "Tech stack & capabilities",
      "stack.h2": "tools backed by documented evidence.",
      "stack.lead": "Core analytical, governance, ESG, and BI capabilities linked directly to portfolio case studies and Notion skill dossiers.",
      "stack.coreDossiers": "Core Skills · Notion Dossiers",
      "stack.toolDossiers": "Tools & Technologies · Notion Dossiers",
      "certs.eyebrow": "Certifications & achievements",
      "certs.h2": "verified credentials synced from notion.",
      "services.eyebrow": "What I offer",
      "services.h2": "consulting, governance & decision support.",
      "services.lead": "Structured engagements tailored for ESG initiatives, business analysis, and data-driven organizations.",
      "edu.eyebrow": "Education & public profiles",
      "edu.h2": "academic foundation & research channels.",
      "contact.eyebrow": "Get in touch",
      "contact.h2": "let’s turn data into clear decisions.",
      "contact.lead": "Based in Jakarta, Indonesia. Always happy to discuss strategic partnerships, data governance, health analytics, ESG reporting, or decision science projects.",
      "contact.emailBtn": "Email me",
      "contact.copyBtn": "Copy email",
      "btn.caseStudy": "Read case study",
      "btn.notion": "Notion",
      "btn.github": "GitHub",
      "btn.databricks": "Databricks SQL"
    },
    id: {
      "nav.work": "Karya",
      "nav.projects": "Proyek",
      "nav.journey": "Pengalaman",
      "nav.stack": "Keahlian",
      "nav.contact": "Kontak",
      "hero.eyebrow": "HEALTH & SUSTAINABILITY DATA SCIENTIST · DECISION INTELLIGENCE · ESG & KEBIJAKAN",
      "hero.h1": "halo, saya upi.",
      "hero.statement": "Saya menjembatani ilmu biomedis, kesehatan masyarakat, kebijakan publik, dan ekonomi sirkular melalui analitik prediktif dan decision intelligence.",
      "hero.intro": "Saya Lutvi Abdullah (Upi), berkembang dari Data & Business Intelligence Analyst menjadi Health & Sustainability Data Scientist yang berfokus pada analitik prediktif, decision intelligence, dan sistem perilaku. Berlatar belakang Sistem Informasi di Cakrawala University serta Climate & Policy Technology di Singapore Management University.",
      "hero.ctaPrimary": "Lihat karya saya",
      "hero.ctaSecondary": "Portofolio Notion",
      "hero.availability": "Berbasis di Jakarta, Indonesia · Terbuka untuk kolaborasi Health & Sustainability Data Science, Kebijakan & ESG",
      "aside.label": "Ringkasan dampak",
      "aside.summary": "Hasil terukur di bidang kesehatan, program wellness korporat, lingkungan, dan pemodelan prediktif di area perkotaan maupun pedesaan.",
      "aside.kpi1": "Pemangku kepentingan",
      "aside.kpi2": "Penurunan sampah org.",
      "aside.kpi3": "Studi analitik & ML",
      "aside.footnote": "91% keterlibatan & 93% kepuasan pada portofolio wellness Rp1,5 miliar (600+ peserta), 88% remediasi malnutrisi berbasis MERL, serta 500+ rumah tangga di Jabodetabek.",
      "acc.eyebrow": "Capaian utama",
      "acc.h2": "keputusan terukur, bukan sekadar dasbor.",
      "acc.lead": "Hasil terkuantifikasi dari program keberlanjutan, tata kelola data, serta studi pemodelan prediktif.",
      "work.eyebrow": "Karya profesional & konsultansi pilihan",
      "work.h2": "tata kelola, keberlanjutan & analitik operasional.",
      "work.lead": "Proyek terapan di tata kelola data, kepatuhan ekonomi sirkular, pengurangan sampah ritel, analitik POS, dan pengalaman pelanggan.",
      "proj.eyebrow": "Sains data, ML & riset pilihan",
      "proj.h2": "peramalan, pemodelan klinis & ekonometrika.",
      "proj.lead": "Studi end-to-end menggunakan Python, SQL, Power BI, dan pemodelan statistik di e-commerce, sistem pangan iklim, kesehatan, dan gizi.",
      "archive.eyebrow": "Arsip lengkap",
      "archive.h3": "semua proyek, dasbor & presentasi.",
      "archive.docsLabel": "Dokumen Karya Pilihan (Google Drive)",
      "archive.learnLabel": "Belajar Analitik Data (Playlist Pilihan)",
      "archive.libraryLabel": "Perpustakaan: Data Analytics & Game Theory",
      "journey.eyebrow": "Perjalanan profesional",
      "journey.h2": "menghubungkan analitik, kebijakan & keberlanjutan.",
      "journey.lead": "Pengalaman mencakup tata kelola data, strategi ESG lintas negara, ekonomi sirkular korporat, dan analitik kesehatan masyarakat di Jakarta.",
      "stack.eyebrow": "Perangkat & kapabilitas",
      "stack.h2": "keahlian yang dibuktikan melalui karya nyata.",
      "stack.lead": "Keahlian analitik, tata kelola data, ESG, dan BI yang terhubung langsung dengan studi kasus serta dokumentasi keahlian di Notion.",
      "stack.coreDossiers": "Keahlian Inti · Dokumentasi Notion",
      "stack.toolDossiers": "Perangkat & Teknologi · Dokumentasi Notion",
      "certs.eyebrow": "Sertifikasi & pencapaian",
      "certs.h2": "kredensial terverifikasi tersinkron dari notion.",
      "services.eyebrow": "Layanan & konsultansi",
      "services.h2": "konsultansi, tata kelola & dukungan keputusan.",
      "services.lead": "Kolaborasi terstruktur untuk inisiatif ESG, analisis bisnis, dan organisasi berbasis data.",
      "edu.eyebrow": "Pendidikan & profil publik",
      "edu.h2": "fondasi akademik & kanal riset.",
      "contact.eyebrow": "Hubungi saya",
      "contact.h2": "mari ubah data menjadi keputusan yang jelas.",
      "contact.lead": "Berbasis di Jakarta, Indonesia. Terbuka untuk berdiskusi seputar kemitraan strategis, tata kelola data, analitik kesehatan, pelaporan ESG, atau proyek decision science.",
      "contact.emailBtn": "Kirim email",
      "contact.copyBtn": "Salin email",
      "btn.caseStudy": "Baca studi kasus",
      "btn.notion": "Notion",
      "btn.github": "GitHub",
      "btn.databricks": "Databricks SQL"
    }
  };

  /* ---------- 3. Theme Toggle Logic ---------- */
  const THEME_KEY = "upi-pastel-theme";
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (themeBtn && themeLabel) {
      const isDark = theme === "dark";
      themeLabel.textContent = isDark ? "Light" : "Dark";
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      themeBtn.setAttribute("aria-pressed", String(isDark));
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {
      /* ignore storage errors */
    }
  }

  let savedTheme = "light";
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") savedTheme = stored;
  } catch (_) {}
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  /* ---------- 4. Language Toggle Logic (EN / ID) ---------- */
  const langBtn = document.getElementById("lang-toggle");
  const langLabel = document.getElementById("lang-label");

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    htmlEl.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    if (langLabel && langBtn) {
      langLabel.textContent = lang === "en" ? "ID" : "EN";
      langBtn.setAttribute(
        "aria-label",
        lang === "en" ? "Switch language to Indonesian" : "Switch language to English"
      );
    }
    try {
      localStorage.setItem("upi-lang", lang);
    } catch (_) {}
  }

  let savedLang = "en";
  try {
    const storedLang = localStorage.getItem("upi-lang");
    if (storedLang === "id" || storedLang === "en") savedLang = storedLang;
  } catch (_) {}
  applyLanguage(savedLang);

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const next = htmlEl.getAttribute("lang") === "en" ? "id" : "en";
      applyLanguage(next);
    });
  }

  /* ---------- 5. Case Study Modal Logic ---------- */
  const modal = document.getElementById("case-study-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalOverview = document.getElementById("modal-overview");
  const modalFindings = document.getElementById("modal-findings");
  const modalAttachments = document.getElementById("modal-attachments");
  const modalLinks = document.getElementById("modal-links");
  const modalCloseBtn = document.getElementById("modal-close");
  let lastFocusedTrigger = null;

  function openModal(caseId, triggerEl) {
    const data = CASE_STUDIES[caseId];
    if (!data || !modal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;

    modalMeta.innerHTML = `
      <div><span>Period</span><strong>${data.period}</strong></div>
      <div><span>Organization</span><strong>${data.org}</strong></div>
      <div><span>Role</span><strong>${data.role}</strong></div>
      <div><span>Team</span><strong>${data.team}</strong></div>
    `;

    modalFindings.innerHTML = data.findings
      .map((item) => `<li>${item}</li>`)
      .join("");

    modalAttachments.innerHTML = data.attachments
      .map((file) => `<span class="tag">${file}</span>`)
      .join("");

    modalLinks.innerHTML = data.links
      .map(
        (lnk) =>
          `<a class="button ${lnk.primary ? "button-primary" : "button-secondary"} button-sm" href="${lnk.url}" target="_blank" rel="noopener noreferrer">${lnk.label} ↗</a>`
      )
      .join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-case-study]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-case-study"), btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* ---------- 6. Archive Category Filtering (Delegated for Live Sync) ---------- */
  const filterBar = document.getElementById("archive-filter-bar");
  const archiveGrid = document.getElementById("archive-grid");
  const archiveCount = document.getElementById("archive-count");

  function applyArchiveFilter(category) {
    const buttons = document.querySelectorAll("#archive-filter-bar .filter-btn");
    const items = document.querySelectorAll("#archive-grid .archive-item");
    buttons.forEach((b) => {
      const active = b.getAttribute("data-filter") === category;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    let visible = 0;
    items.forEach((item) => {
      const cats = (item.getAttribute("data-category") || "").split(" ");
      const show = category === "all" || cats.includes(category);
      item.hidden = !show;
      if (show) visible += 1;
    });
    if (archiveCount) {
      archiveCount.textContent = `${visible} / ${items.length}`;
    }
  }

  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      applyArchiveFilter(btn.getAttribute("data-filter") || "all");
    });
  }

  /* ---------- 7. Copy Email Action ---------- */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "lutvi.abd88@gmail.com";
      const isId = htmlEl.getAttribute("lang") === "id";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = isId ? "Tersalin!" : "Copied!";
      } catch (_) {
        window.prompt(isId ? "Salin alamat email:" : "Copy email address:", email);
      }
      window.setTimeout(() => {
        const langNow = htmlEl.getAttribute("lang") === "id" ? "id" : "en";
        copyEmailBtn.textContent = I18N[langNow]["contact.copyBtn"];
      }, 1800);
    });
  }

  /* ---------- 8. Full Notion Sync Hydration Engine ---------- */
  // Optional: Paste your deployed Cloudflare Worker URL here for 0-second live sync.
  // Leave empty ("") to use the auto-synced data/portfolio.json updated by GitHub Actions.
  const LIVE_SYNC_URL = "";
  const STATIC_SYNC_URL = "data/portfolio.json";

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hydratePortfolio(data) {
    if (!data || typeof data !== "object") return;

    // 1. Email sync
    const syncedEmail = data.profile?.email;
    if (syncedEmail) {
      document.querySelectorAll("[data-email-link]").forEach((a) => {
        a.setAttribute("href", `mailto:${syncedEmail}`);
      });
      document.querySelectorAll("[data-email-text]").forEach((a) => {
        a.setAttribute("href", `mailto:${syncedEmail}`);
        a.textContent = syncedEmail;
      });
      if (copyEmailBtn) copyEmailBtn.setAttribute("data-email", syncedEmail);
    }

    // 2. Projects Archive & KPI Count sync
    if (Array.isArray(data.projects) && data.projects.length && archiveGrid) {
      const total = data.projects.length;
      const kpiCount = document.getElementById("kpi-project-count");
      if (kpiCount) kpiCount.textContent = String(total);

      const catCounts = { all: total, featured: 0, ml: 0, dashboards: 0, excel: 0, sql: 0, r: 0, decks: 0 };
      data.projects.forEach((p) => {
        if (catCounts[p.category] !== undefined) catCounts[p.category] += 1;
      });

      const filterDefs = [
        ["all", "All"],
        ["featured", "Featured"],
        ["ml", "AI & ML"],
        ["dashboards", "Dashboards"],
        ["excel", "Excel"],
        ["sql", "SQL"],
        ["r", "R Programming"],
        ["decks", "Decks"]
      ];
      if (filterBar) {
        filterBar.innerHTML = filterDefs
          .filter(([k]) => k === "all" || catCounts[k] > 0)
          .map(
            ([k, lbl], idx) =>
              `<button class="filter-btn${idx === 0 ? " is-active" : ""}" type="button" data-filter="${k}" aria-pressed="${idx === 0}">${lbl} (${catCounts[k]})</button>`
          )
          .join("");
      }

      archiveGrid.innerHTML = data.projects
        .map((p) => {
          const toolText = Array.isArray(p.tools) ? p.tools.join(" · ") : p.categoryLabel || "";
          const extras = (p.extraLinks || [])
            .map(
              (l) =>
                `<a class="text-link" href="${escHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escHtml(l.label)} ↗</a>`
            )
            .join("");
          return `
            <article class="archive-item" data-category="${escHtml(p.category)}">
              <div>
                <div class="archive-top">
                  <span class="archive-cat">${escHtml(p.categoryLabel)} · ${escHtml(p.domain)}</span>
                  <span class="archive-metric">${escHtml(p.metric)}</span>
                </div>
                <h4 class="archive-title">${escHtml(p.title)}</h4>
                <p class="archive-desc">${escHtml(p.description)}</p>
              </div>
              <div class="archive-footer">
                <span class="tag">${escHtml(toolText)}</span>
                <div class="archive-links">
                  ${extras}
                  <a class="text-link" href="${escHtml(p.url)}" target="_blank" rel="noopener noreferrer">Notion ↗</a>
                </div>
              </div>
            </article>`;
        })
        .join("");

      applyArchiveFilter("all");
    }

    // 3. Skills & Tools Dossiers sync
    const coreEl = document.getElementById("notion-core-skills");
    if (coreEl && Array.isArray(data.skills?.core) && data.skills.core.length) {
      coreEl.innerHTML = data.skills.core
        .map(
          (s) =>
            `<a class="dossier-chip" href="${escHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escHtml(s.name)} ↗</a>`
        )
        .join("");
    }
    const toolsEl = document.getElementById("notion-tools");
    if (toolsEl && Array.isArray(data.skills?.tools) && data.skills.tools.length) {
      toolsEl.innerHTML = data.skills.tools
        .map(
          (s) =>
            `<a class="dossier-chip" href="${escHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escHtml(s.name)} ↗</a>`
        )
        .join("");
    }

    // 4. Certifications sync (including issued dates, summaries & nested subpages like R Programming)
    const certsEl = document.getElementById("certifications-list");
    if (certsEl && Array.isArray(data.certifications) && data.certifications.length) {
      certsEl.innerHTML = data.certifications
        .map((c, i) => {
          const badge = c.issued || `Cert ${String(i + 1).padStart(2, "0")}`;
          const subLinks = Array.isArray(c.subpages) && c.subpages.length
            ? c.subpages
                .map(
                  (sp) =>
                    ` · <a class="text-link" href="${escHtml(sp.url)}" target="_blank" rel="noopener noreferrer">${escHtml(sp.title)} ↗</a>`
                )
                .join("")
            : "";
          const descHtml = c.summary ? `<p style="margin-bottom:0.35rem;">${escHtml(c.summary)}</p>` : "";
          return `
            <div class="recognition-cell">
              <span class="recognition-year">${escHtml(badge)}</span>
              <div>
                <h3>${escHtml(c.title)}</h3>
                ${descHtml}
                <p><a class="text-link" href="${escHtml(c.url)}" target="_blank" rel="noopener noreferrer">View credential in Notion ↗</a>${subLinks}</p>
              </div>
            </div>`;
        })
        .join("");
    }

    // 5. Services ("What I offer") sync
    const servicesEl = document.getElementById("services-grid");
    if (servicesEl && Array.isArray(data.services) && data.services.length) {
      servicesEl.innerHTML = data.services
        .map(
          (sv) => `
            <article class="service-card">
              <div>
                <p class="service-num">${escHtml(sv.number)}</p>
                <h3>${escHtml(sv.title)}</h3>
                <p class="service-desc">${escHtml(sv.description)}</p>
              </div>
              <ul class="service-features">
                ${(sv.features || []).map((f) => `<li>${escHtml(f)}</li>`).join("")}
              </ul>
            </article>`
        )
        .join("");
    }

    // 6. Sample Work PDFs & Learn Data Analytics sync
    const sampleEl = document.getElementById("sample-work-links");
    if (sampleEl && Array.isArray(data.sampleWork) && data.sampleWork.length) {
      sampleEl.innerHTML = data.sampleWork
        .map(
          (doc) =>
            `<a class="text-link" href="${escHtml(doc.url)}" target="_blank" rel="noopener noreferrer">${escHtml(doc.label)} ↗</a>`
        )
        .join("");
    }
    const learnEl = document.getElementById("learning-links");
    if (learnEl && Array.isArray(data.learningResources) && data.learningResources.length) {
      learnEl.innerHTML = data.learningResources
        .map(
          (r) =>
            `<a class="text-link" href="${escHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escHtml(r.topic)} ↗</a>`
        )
        .join("");
    }
    const libEl = document.getElementById("library-links");
    if (libEl && Array.isArray(data.libraryResources) && data.libraryResources.length) {
      libEl.innerHTML = data.libraryResources
        .map(
          (item) =>
            `<a class="text-link" href="${escHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escHtml(item.title)} ↗</a>`
        )
        .join("");
    }

    // 7. Footer Sync Status Badge
    const syncEl = document.getElementById("sync-status");
    if (syncEl && data.meta?.lastSyncedAt) {
      const dt = new Date(data.meta.lastSyncedAt);
      const formatted = Number.isNaN(dt.getTime())
        ? ""
        : dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      const label = data.meta.mode === "realtime-worker" ? "Live Notion Sync" : "Synced with Notion";
      syncEl.innerHTML = `<span class="sync-dot" aria-hidden="true"></span><span>${label}${formatted ? ` · ${formatted}` : ""}</span>`;
    }
  }

  async function initNotionSync() {
    try {
      const res = await fetch(STATIC_SYNC_URL, { cache: "no-store" });
      if (res.ok) {
        const staticData = await res.json();
        hydratePortfolio(staticData);
      }
    } catch (_) {
      /* Graceful fallback to static HTML when opened via file:// */
    }

    if (LIVE_SYNC_URL) {
      try {
        const liveRes = await fetch(LIVE_SYNC_URL, { cache: "no-store" });
        if (liveRes.ok) {
          const liveData = await liveRes.json();
          hydratePortfolio(liveData);
        }
      } catch (_) {
        /* Keep data/portfolio.json content if worker is unreachable */
      }
    }
  }

  initNotionSync();
})();
