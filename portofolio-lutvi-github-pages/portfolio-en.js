export const englishCopy = {
  'Customer-Experience-Using-EDA-Analytics': {
    question: 'Which city should be the first priority for improving customer satisfaction?',
    summary: 'This study examines customer satisfaction across 10 cities to identify markets at risk of losing customers.',
    highlight: ['2.84/5', 'Average customer rating'],
    sections: [
      ['Method', 'The analysis used descriptive statistics, a correlation matrix, revenue and satisfaction quadrants, and the study’s rating-based NPS segmentation: below 3.0, 3.0–3.9, and 4.0 or higher.'],
      ['Findings', 'More than 58% of customers rated their experience below 3. The average age was 41.53, with peaks at 41.5–46.2 and 50.9–55.6. The correlation between orders and revenue was 0.748, while the correlation between revenue and ratings was 0.091. Medan and Semarang each had 16 customers.'],
      ['Proposed actions', 'Yogyakarta generated over Rp80 million and recorded the lowest rating (2.00) and an NPS of −80.0. The study proposes auditing fulfillment and contacting low-scoring customers, applying practices from Medan, and testing referrals in Denpasar (+28.6), Jakarta (+16.7), and Depok (+12.5), the only cities with positive NPS.'],
    ],
  },
  'Performance-Analytics-EDA-Decision-Analytics': {
    question: 'How can an online store increase order value while protecting margins?',
    summary: 'The study evaluates upselling, marketing channels, and sales patterns to identify opportunities to improve store margins.',
    highlight: ['Rp150,000', 'Average order value before the proposed changes'],
    sections: [
      ['Method', 'The study used exploratory data analysis, profit classification on 80 test transactions, and ARIMA to forecast daily revenue with a 90% interval. Apriori was proposed to identify combinations of products and high-margin accessories.'],
      ['Findings', 'The correlation between quantity and transaction value was 0.024. Sales spiked around the 5th and 15th. Sports products generated Rp12.44 million at a gross margin of about 25%. Instagram Ads generated 84 orders, while email and WhatsApp campaigns produced margins of around 26%. The classification model achieved 55% accuracy.'],
      ['Proposed actions', 'Test a minimum spend of Rp200,000 for free shipping or cashback, redirect 20–30% of Instagram Ads spending to customer relationship management, and stock more sports products before peak periods. For the next model, consider unit price, purchase frequency, and promotional interactions.'],
    ],
    links: ['Related e-commerce case study page'],
  },
  'MERL-Data-Governance-Specialist-Project': {
    question: 'What can an overall satisfaction score miss when evaluating training?',
    summary: 'The project developed data governance and an early-warning dashboard to help Rakamin evaluate its learning programs.',
    highlight: ['428', 'Participant feedback records analyzed'],
    sections: [
      ['Method and responsibilities', 'Monitoring, Evaluation, Research, and Learning (MERL) covered in-person classes, online classes, and webinars. Lutvi developed procedures based on DAMA-DMBOK, a RACI matrix for the Data and Learning teams, role-based access controls, a metadata dictionary, schema validation, and audit logs for sources, row counts, and missing values.'],
      ['Findings', 'The overall recommendation score was 9.15/10. Instructional clarity in in-person classes scored 2.57/5, and the practical application of webinar skills scored 2.88/5. These differences revealed issues obscured by the overall score.'],
      ['Outcome and follow-up', 'A Google Sheets dashboard with status alerts helped the team respond sooner. Recommendations included emphasizing teaching methods during tutor orientation, adding 15-minute microlearning sessions to in-person classes, and offering interactive workshops online.'],
    ],
  },
  'Machine-Learning-in-Health-Predictive-Analytics': {
    question: 'How accurately does a linear SVM classify diabetes in the PIMA dataset?',
    summary: 'This study uses a linear support vector machine to classify diabetes in the PIMA dataset.',
    highlight: ['77.27%', 'Accuracy on the project’s test set'],
    sections: [
      ['Data and method', 'The PIMA dataset contains 768 records and eight medical features, with 500 records in the non-diabetes class and 268 in the diabetes class. Features were standardized with StandardScaler. A stratified split produced 614 training records and 154 test records.'],
      ['Findings', 'The linear SVM reached 78.66% training accuracy and 77.27% test accuracy. Initial exploration found higher average glucose levels and age in the diabetes group.'],
      ['Deliverable', 'The notebook demonstrates inference from one row containing eight features and displays the predicted class.'],
    ],
  },
  'CSA-Business-Process-Analysis': {
    question: 'Do existing loyalty tiers reflect how often customers visit and how much they spend?',
    summary: 'The project examines customer loyalty and menu preferences using coffee shop transactions from 2023 to 2025.',
    highlight: ['0.88', 'Correlation between visit frequency and total revenue'],
    sections: [
      ['Findings', 'Correlations between the old loyalty tiers and spending or visits ranged from −0.07 to −0.15. Popular drinks included lattes, cappuccinos, palm sugar milk coffee, teh tarik, and hot chocolate.'],
      ['Proposed actions', 'Base loyalty tiers on visit frequency, offer add-ons and bundles at checkout, and promote high-value customers to VIP status. Expand digital touchpoints across stores, and use customer profiles to guide menu and accessibility decisions.'],
      ['Projected outcomes', 'The study projected a 5–8% reduction in wasted discounts, a 10–15% increase in spending per visit, a 15–20% increase in gross margin from bundles, and a 20–25% increase in 12-month customer lifetime value.'],
    ],
  },
  'Relationship-Between-Food-Nutrition-To-Psychology-Effect-on-Human-Adult': {
    title: 'Food, Nutrition, and Psychological Outcomes in Adults',
    question: 'How can dietary intake data be linked to psychological measures in adults?',
    summary: 'The project maps nutritional composition by food category and proposes a way to study its relationship with psychological measures.',
    highlight: ['16.14%', 'Beef’s share of the reported cholesterol distribution'],
    sections: [
      ['Method', 'Nutrition data were consolidated in Power BI and portion sizes were standardized. Variables included carbohydrates, fiber, cholesterol, choline, alpha-carotene, ash, and several types of fat. The labels “1 serving” and “1 piece” accounted for 2.8% and 3.2% of records, respectively.'],
      ['Descriptive findings', 'The highest recorded carbohydrate values were for ready-to-eat cereal (1,054,656), candy (632,558), fast food (281,911), and bakery products (236,416). Beef had the largest share of cholesterol (16.14%), followed by pork (11.04%), fast food (9.45%), and lamb (8.68%). Tomato products stood out for lycopene.'],
      ['Proposed follow-up analysis', 'Link intake to PHQ-9, GAD-7, or cognitive measures through anonymized IDs and dates. A star schema connects dietary and assessment tables to person, time, and food-category dimensions. The study proposes Pearson correlation, multivariable regression, scatterplots, and time-series charts to examine these relationships.'],
    ],
  },
  'Sustainability-Analyst-at-Super-Indo': {
    question: 'How were employee participation and waste volumes used to evaluate the Pilah Sampah program?',
    summary: 'The project tracks employee participation and outcomes for the Pilah Sampah waste-sorting program at Lion Super Indo headquarters.',
    highlight: ['−40%', 'Plastic waste over six months, as reported in the case study'],
    sections: [
      ['Responsibilities', 'Define ESG program requirements, coordinate data collection with HR, HRIS, and corporate communications, and work with sustainability stakeholders.'],
      ['Outcome', 'The National Waste Campaign tracked ESG metrics and employee participation. The portfolio reports a 40% reduction in plastic waste over six months.'],
    ],
  },
  'ESG-Specialist-Circular-Strategis-at-PT-Kola-Borasi': {
    title: 'ESG Specialist and Circular Economy Strategist at PT Kola Borasi',
    question: 'How can circular economy standards be applied to cross-border trade policies?',
    summary: 'The project brings together import and export strategy, corporate social responsibility, environmental compliance, and circular economy standards.',
    highlight: ['320+', 'Stakeholders in the project network'],
    sections: [
      ['Responsibilities', 'Review and update safe working procedures with cross-functional teams. Over two months, coordinate 22 Malaysian and 45 Indonesian stakeholders in designing and monitoring import and export policies.'],
      ['Reported outcomes', 'The portfolio reports 100% environmental compliance, integration of cross-border sustainability standards, and a figure of 70% for the green finance and carbon indicator cited in its IFRS S1 reporting.'],
    ],
  },
  'Food-Winter-Analysis': {
    question: 'Which seasonal menu items are the strongest candidates for bundles?',
    summary: 'The study evaluates pricing, popularity, and cross-selling opportunities for a coffee shop’s seasonal menu.',
    highlight: ['155', 'Winter menu items analyzed'],
    sections: [
      ['Analysis', 'Exploratory analysis identified distinct price tiers and uneven product popularity. Evaluation of the classification model highlighted limitations in the available features.'],
      ['Follow-up', 'Test menu cross-selling, use MERL to evaluate model performance, and apply circular practices to organic waste.'],
    ],
  },
  'SQL-Analytics-EDA-Food-Canteen-Transaction': {
    title: 'Canteen Sales and Transactions: Exploratory SQL Analysis',
    question: 'Which products and payment methods contribute most to canteen revenue?',
    summary: 'The project examines canteen revenue, product performance, and transaction values for QRIS and cash payments.',
    highlight: ['Rp237.7 million', 'Canteen revenue in the case study'],
    sections: [
      ['Method', 'Clean point-of-sale data and standardize currency formats. Use exploratory analysis, hypothesis testing, and classification to examine what drives revenue and how customers purchase.'],
      ['Findings', 'The study covered more than 30,000 transactions over 10 months. Tahu bakso, tahu bakso balado, and crispy sandwiches were leading contributors, with individual tahu bakso variants earning up to Rp25.9 million. QRIS contributed nearly 70% of revenue, and the study’s tests found a higher average transaction value for QRIS than for cash.'],
      ['Deliverable', 'An interactive Databricks dashboard tracks transaction, product, payment, and inventory trends.'],
    ],
    links: ['SQL query in Databricks', 'Food Canteen Analysis on Notion'],
  },
  'Sales-Analytics-EDA-Strategy-Decision': {
    title: 'Sales Analytics: Exploratory Analysis and Strategy',
    question: 'How closely are website visits, ad spending, and product promotions associated with sales?',
    summary: 'The study examines the relationship between advertising, site traffic, product promotions, and monthly sales.',
    highlight: ['0.924', 'Correlation between website visits and sales'],
    sections: [
      ['Method', 'The study used descriptive statistics, distribution analysis, correlations, and ordinary least squares regression on 36 months of operations and marketing data. Marketing spend and sales had a correlation of 0.73.'],
      ['Findings', 'Average annual growth was about 19%. Revenue rose from roughly US$130,000 in early 2023 to over US$225,000 in late 2025. The model estimated that promoting one more product was associated with an additional US$4,530 in monthly sales.'],
      ['Proposed actions', 'Target 75,000–80,000 qualified visits to support approximately US$200,000 in monthly revenue. Feature at least four products per campaign and coordinate inventory with marketing schedules.'],
    ],
  },
  'Machine-Learning-Food-Systems': {
    question: 'How did Australian farm income and agricultural emissions change between 1990 and 2024?',
    summary: 'The study examines Australian agricultural earnings and emissions from 1990 to 2024, with projections through 2029.',
    highlight: ['−63.1%', 'Change in agricultural carbon intensity, 1990–2024'],
    sections: [
      ['Scope', 'The analysis covers 245 region-year records over 35 years in NSW, NT, QLD, SA, TAS, VIC, and WA. It includes agroclimate, resource efficiency, input costs, financial leverage, and greenhouse gas emissions.'],
      ['Findings', 'National farm income rose 144.0%, from 3,825.21 to 9,331.93 in the report’s AUD units. Agricultural emissions fell 10.1%, from 87.36 to 78.55 MtCO₂e. Carbon intensity fell from 22.84 to 8.42 MtCO₂e per 1,000 units of income.'],
    ],
  },
  'Machine-Learning-Sales-Performance': {
    question: 'Which forecasting model best matches actual sales for operational planning?',
    summary: 'This case study forecasts 12 months of sales to support procurement, inventory, staffing, and cash flow planning.',
    highlight: ['2.20%', 'MAPE for multiplicative Holt–Winters'],
    sections: [
      ['Sales patterns', 'Monthly average sales rose from Rp217.52 million in 2021 to Rp341.32 million in 2025. November and December were the peak months, while February was the lowest. The gap between February and December widened from Rp90.6 million to Rp110.9 million.'],
      ['Model evaluation', 'Mean absolute error was Rp41.98 million for naive forecasting, Rp29.95 million for seasonal naive, and Rp7.66 million for multiplicative Holt–Winters. Holt–Winters had an RMSE of Rp11.94 million. The November 2023 promotional spike (Rp363.4 million) contributed to a Rp33 million overforecast for November 2025.'],
      ['Projections and decisions', 'The source lists 2026 projections of Rp379.4 million for January, Rp333.0 million for February, Rp346.6 million for March, Rp380.0 million for October, Rp429.1 million for November, and Rp451.9 million for December. The study suggests cutting supplier orders by 12.2% in February and keeping an inventory cushion of about Rp12 million ahead of the peak.'],
      ['Limitations', 'The univariate model relies on historical patterns and excludes competitor prices, inflation, and marketing spend. The study proposes including a promotion variable in a SARIMAX model.'],
    ],
  },
  'Machine-Learning-Diabetes-Prediction': {
    question: 'How do feature quality and the data split affect evaluation of the classifier?',
    summary: 'This case study examines exploratory analysis, feature standardization, and classifier evaluation in the diabetes prediction notebook.',
    highlight: ['119/154', 'Correct predictions on the test set'],
    sections: [
      ['Data split', 'An 80/20 stratified split produced 614 training records (400 non-diabetes, 214 diabetes) and 154 test records (100 non-diabetes, 54 diabetes). The class proportions were approximately 65.1% and 34.9%.'],
      ['Feature quality', 'In this study, zero indicates missing values for glucose, blood pressure, skin thickness, insulin, and BMI. Insulin was right-skewed, with a mean of 79.80, median of 30.50, standard deviation of 115.24, and maximum of 846.0. Glucose (0.98), BMI (0.61), age (0.50), and pregnancy count (0.47) had the largest standardized separation between classes.'],
      ['Evaluation', 'Training accuracy was 78.66% (483/614), and test accuracy was 77.27% (119/154). The gap was 1.39 percentage points, and test accuracy was 12.17 points above the 65.10% majority-class baseline. The notebook uses two inference examples to illustrate the role of individual features.'],
    ],
  },
  'Food-Winter-Data-Analysis': {
    question: 'How are seasonal purchasing patterns presented in the deck and notebook?',
    summary: 'A presentation deck and companion notebook for the winter menu study.',
  },
  'Mall-Cakrawala-Analysis': {
    question: 'What do the presentation deck and notebook cover in the Mall Cakrawala study?',
    summary: 'A group presentation and companion notebook for the Mall Cakrawala case study.',
  },
  'Dashboard-Product-Sales-FMCG-2026': {
    title: 'FMCG Product Sales Dashboard, 2026',
    question: 'How does the dashboard present FMCG product sales across 2026?',
    summary: 'A visualization of fast-moving consumer goods sales in 2026.',
  },
  'Dashboard-Project-Management': {
    title: 'Project Management Dashboard',
    question: 'How can a team monitor its project portfolio in one view?',
    summary: 'A dashboard for monitoring a portfolio of projects.',
  },
  'Dashboard-Pemantauan-Status-Balita-May-2026': {
    title: 'Under-Five Health Monitoring Dashboard, May 2026',
    question: 'How was the health status of children under five monitored in May 2026?',
    summary: 'A dashboard for tracking the health status of children under five in May 2026.',
  },
  'Dashboard-Pemantauan-Status-Balita-June-2026': {
    title: 'Under-Five Health Monitoring Dashboard, June 2026',
    question: 'How was the health status of children under five monitored in June 2026?',
    summary: 'A dashboard for tracking the health status of children under five in June 2026.',
  },
  'Dashboard-Pemantauan-Status-Balita-July-2026': {
    title: 'Under-Five Health Monitoring Dashboard, July 2026',
    question: 'How was the health status of children under five monitored in July 2026?',
    summary: 'A dashboard for tracking the health status of children under five in July 2026.',
  },
  'Sales-Product-Performance-by-Region': {
    question: 'Which products and stores drive sales in each region?',
    summary: 'The project compares revenue, order value, and sales volume across regions.',
    highlight: ['3,000–4,000', 'Units sold per region'],
    sections: [['Findings', 'Tablets, laptops, and printers generated the most revenue. Laptops, tablets, monitors, and chairs recorded average order values above 60,000 in the dataset’s units. Phones ranked lowest on both revenue and average order value. In the Central region, Store D led, followed by Stores A and C.']],
  },
  'Project-Report-by-Performance': {
    question: 'How do workload, completion rates, and outstanding tasks vary across teams?',
    summary: 'The report tracks workload, project success, duration, and outstanding tasks.',
    highlight: ['22 days', 'Most common project duration'],
    sections: [['Findings', 'Marketing handled the most projects, followed by Training and Support with comparable workloads. Most projects recorded 100% success. Other common durations were 27 and 35 days. Sam, Rachel, Mark, and Fiona each had two open tasks, while the remaining team members had one each.']],
  },
  '1000-Sales-Records-By-World-Map': {
    title: '1,000 Sales Records on a World Map',
    question: 'Which regions contribute the most to global sales revenue?',
    summary: 'The project visualizes revenue, profit, volume, and peaks in average order value for global consumer goods sales.',
    highlight: ['5.05 million', 'Units sold across 1,000 aggregated records'],
    sections: [['Findings', 'Revenue exceeded 1.32 billion and profit was 391.2 million in the dataset’s units. Sub-Saharan Africa and Europe led in revenue, while North America ranked lowest. Average order value showed several pronounced spikes between 2010 and 2017. Product categories included baby food, beverages, cereals, clothing, cosmetics, fruit, and household supplies.']],
  },
  'Food-Canteen-Analysis': {
    question: 'How can transaction trends and menu rankings help managers set inventory priorities?',
    summary: 'A SQL analysis of canteen transactions to understand sales performance and inform inventory, menu, and financial planning.',
    highlight: ['10 months', 'Period covered by the canteen transaction data'],
    sections: [
      ['Data and context', 'The project uses point-of-sale records from August 2025 to May 2026 to understand sales and customer payment behavior.'],
      ['Method', 'Time-series aggregation tracks transaction volume and revenue. Grouping and ranking by product calculates revenue per item and identifies the five highest-performing menu items.'],
      ['How to use the findings', 'Transaction and revenue trends can help managers prioritize inventory, review the menu mix, and prepare financial forecasts.'],
    ],
    links: ['SQL query in Databricks'],
  },
};

const fields = {
  'Kebijakan & analitik': 'Policy & analytics',
  'Kesehatan': 'Health',
  'Pangan & minuman': 'Food & beverage',
  'Nutrisi': 'Nutrition',
  'Keberlanjutan': 'Sustainability',
  'Ekspor–impor': 'Import & export',
  'Bisnis': 'Business',
};
const metadata = {
  'Sektor swasta': 'Private sector',
  '1 orang': '1 person',
  '2 orang': '2 people',
  '5 orang': '5 people',
  'Lebih dari 500 rekan kerja': 'More than 500 colleagues',
};
const tools = {
  Klasifikasi: 'Classification',
  'Analisis data panel': 'Panel data analysis',
  Peramalan: 'Forecasting',
  'Analisis time series': 'Time-series analysis',
};
const dateWords = { Agustus: 'August', Maret: 'March', Mei: 'May', Oktober: 'October', dicatat: 'recorded' };
const translateDate = (date) => date.replace(/^Data /, 'Data from ').replace(/Agustus|Maret|Mei|Oktober|dicatat/g, (word) => dateWords[word]);

export function translateProject(project) {
  const copy = englishCopy[project.slug.slice(0, -33)];
  return {
    ...project,
    ...copy,
    domain: fields[project.domain] ?? project.domain,
    meta: project.meta?.map((value, i) => i === 0 ? translateDate(value) : metadata[value] ?? value),
    tools: project.tools?.map((value) => tools[value] ?? value),
    links: project.links?.map(([label, url], i) => [
      copy.links?.[i] ?? (label === 'Repositori GitHub' ? 'GitHub repository' : label), url
    ]),
  };
}

export const englishCollections = {
  featured: 'Featured projects',
  ml: 'AI & machine learning',
  decks: 'Case study decks',
  dashboards: 'Dashboards',
  excel: 'Microsoft Excel',
  sql: 'SQL',
};
export const englishSourceCollections = {
  'Proyek unggulan': 'Featured projects',
  'Visualisasi & dashboard': 'Visualizations & dashboards',
};
export const englishProfiles = {
  GitHub: ['GitHub', 'Code and analytics notebooks'],
  'Tableau Public': ['Tableau Public', 'Visualizations and dashboards'],
  LinkedIn: ['LinkedIn', 'Professional profile'],
  Instagram: ['Instagram', '@lutviabd profile'],
  Behance: ['Behance', 'Program and campaign design'],
  'T-Shaped Portfolio': ['T-Shaped Portfolio', 'Cross-disciplinary portfolio'],
  'Health Science & Nutrition': ['Health Science & Nutrition', 'Behavioral health and nutrition portfolio'],
  'Google Scholar': ['Google Scholar', 'Publications and citations'],
  ResearchGate: ['ResearchGate', 'Publications and research profile'],
  'Academia.edu': ['Academia.edu', 'Academic profile'],
  'Corporate Wellness': ['Corporate Wellness', 'Health and wellness programs'],
  'Portofolio Notion': ['Notion Portfolio', 'Original profile and case studies'],
};
