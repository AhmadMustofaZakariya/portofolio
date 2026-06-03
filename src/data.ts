/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectHighlight {
  text: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  metrics: ProjectMetric[];
  github?: string;
  status?: string;
}

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'ecommerce-customer-behavior',
    title: 'E-Commerce Customer Behavior Analysis',
    category: 'Data Engineering / Business Analytics',
    github: 'https://github.com/AhmadMustofaZakariya/Customer-Behavior-Analysis',
    description: 'Built an end-to-end ETL pipeline and interactive analytics dashboard to analyze purchasing patterns and customer segments of 348 e-commerce customers, surfacing actionable insights for Marketing and CRM divisions.',
    highlights: [
      'Automated Airflow DAG (Extract PostgreSQL → Clean → Load Elasticsearch), scheduled weekly',
      'Enforced 7 Great Expectations validation rules to guarantee data quality',
      'Discovered Gold members average 2.8x higher spend (~1,311) vs Bronze (~474)',
      'Delivered a 6-visualization Kibana dashboard for self-service business monitoring'
    ],
    tags: ['Python', 'Apache Airflow', 'Docker', 'PostgreSQL', 'Elasticsearch', 'Kibana', 'Great Expectations', 'Pandas'],
    metrics: [
      { label: 'Customers Analyzed', value: '348' },
      { label: 'Validation Rules', value: '7' },
      { label: 'Gold vs Bronze Spend', value: '2.8x' }
    ]
  },
  {
    id: 'staywise-platform',
    title: 'StayWise — E-Commerce AI Analytics Platform',
    category: 'AI Platform / Full-Stack Analytics',
    status: 'In Development',
    description: 'Collaborated in a team of 3 to engineer an end-to-end enterprise analytics platform for e-commerce, providing real-time customer intelligence and self-service analytics for CMO/CRO/CEO decision-making. Powered by 17,000+ synthetic transaction records.',
    highlights: [
      'Engineered WiseAI — an AI-powered business assistant using LangChain & LangGraph, enabling executives to query company data in natural language and receive real-time business insights',
      'Developed customer segmentation model (K-Means, 3 clusters) to distinguish distinct customer behavioral groups for targeted retention strategies',
      'Designed conversational AI architecture with multi-step reasoning and dynamic chart generation capabilities'
    ],
    tags: ['Python', 'LangChain', 'LangGraph', 'Scikit-learn', 'PostgreSQL', 'Docker'],
    metrics: [
      { label: 'Transaction Records', value: '17,000+' },
      { label: 'K-Means Clusters', value: '3' },
      { label: 'Pipeline Stages', value: '4' }
    ]
  },
  {
    id: 'coffee-shop-sales',
    title: 'Coffee Shop Sales Analysis',
    category: 'Exploratory Data Analysis / Business Intelligence',
    github: 'https://github.com/AhmadMustofaZakariya/Coffee-Sales-Analysis',
    description: 'Executed end-to-end EDA on 3,547 transaction records (March 2024–March 2025) from a coffee shop to surface revenue trends, peak demand patterns, and product performance.',
    highlights: [
      'Identified peak transaction hours between 10 AM–4 PM',
      'Flagged Americano with Milk and Latte as top-performing products',
      'Highest revenue month: October',
      'Proposed a data-backed bundling promotion strategy for peak hours',
      'Delivered an interactive Tableau & Power BI dashboard for KPI monitoring'
    ],
    tags: ['Python', 'Pandas', 'SciPy', 'Seaborn', 'Matplotlib', 'Tableau', 'Power BI'],
    metrics: [
      { label: 'Transactions Analyzed', value: '3,547' },
      { label: 'Peak Hours', value: '10AM–4PM' },
      { label: 'Top Products Identified', value: '2' }
    ]
  },
  {
    id: 'bank-marketing-camp',
    title: 'Bank Marketing Campaign Prediction',
    category: 'Machine Learning / Predictive Analytics',
    github: 'https://github.com/AhmadMustofaZakariya/Bank-Marketing-Customer-Prediction',
    description: 'Developed a predictive analytics solution to fix inefficient telemarketing at Bank Berlian — where only 11.7% of contacted customers subscribed to term deposits. Built from 41,188 customer records.',
    highlights: [
      'Benchmarked 5 classification models: KNN, SVM, Decision Tree, Random Forest, XGBoost',
      'Tuned hyperparameters via RandomSearchCV using F1-Score as the primary metric',
      'Deployed final model as an interactive Streamlit app on HuggingFace Spaces for real-time scoring'
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Imbalanced-learn', 'Seaborn', 'Matplotlib', 'Streamlit', 'HuggingFace'],
    metrics: [
      { label: 'Customer Records', value: '41,188' },
      { label: 'Models Benchmarked', value: '5' },
      { label: 'Conversion Baseline', value: '11.7%' }
    ]
  }
];

export const SKILL_CATEGORIES = [
  {
    name: 'Programming',
    skills: ['Python (Primary)', 'SQL (Primary)']
  },
  {
    name: 'Data Analysis',
    skills: ['Pandas', 'NumPy', 'SciPy', 'Statistical Analysis', 'Hypothesis Testing', 'Exploratory Data Analysis (EDA)', 'Business Analytics']
  },
  {
    name: 'Data Visualization',
    skills: ['Matplotlib', 'Seaborn', 'Tableau', 'Power BI', 'Kibana']
  },
  {
    name: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'Elasticsearch']
  },
  {
    name: 'Data Infrastructure & ETL',
    skills: ['Apache Airflow', 'Docker', 'ETL Pipelines', 'Great Expectations']
  },
  {
    name: 'Deployment & Tools',
    skills: ['Streamlit', 'HuggingFace', 'Git', 'Jupyter Notebook']
  }
];
