export interface Roadmap { title: string; level: string; duration: string; steps: string[] }

// Starter roadmaps. Stages, prerequisites and progress tracking arrive in Phase 5.
export const roadmaps: Roadmap[] = [
  { title: 'Statistics Foundations', level: 'Academic learning path', duration: 'Self-paced', steps: ['Descriptive statistics', 'Probability theory', 'Random variables', 'Probability distributions', 'Sampling distributions', 'Statistical inference', 'Regression and modeling'] },
  { title: 'Data Science', level: 'Beginner to intermediate', duration: '6–9 months', steps: ['Python and Jupyter', 'Statistics and probability', 'SQL and data cleaning', 'Exploratory data analysis', 'Visualization and storytelling', 'Machine learning foundations', 'End-to-end projects'] },
  { title: 'Data Engineering', level: 'Beginner to job-ready', duration: '6–12 months', steps: ['Python fundamentals', 'SQL and relational databases', 'Linux and Git', 'Data processing with Pandas', 'ETL / ELT pipelines', 'Airflow, Spark and cloud', 'Portfolio projects'] },
]
