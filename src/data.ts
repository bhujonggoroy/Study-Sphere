export type Topic = { title: string; description: string; tag: string; visual?: string }
export type Course = { code: string; name: string; semester: string; topics: Topic[] }

export const courses: Course[] = [
  {
    code: 'STT 101',
    name: 'Introduction to Statistics',
    semester: 'Level 1 · Semester 1',
    topics: [
      { title: 'Types of Data', description: 'Qualitative, quantitative, discrete and continuous data.', tag: 'Foundations' },
      { title: 'Frequency Distribution', description: 'Organizing observations into a useful frequency table.', tag: 'Descriptive Statistics' },
      { title: 'Measures of Central Tendency', description: 'Mean, median and mode with practical examples.', tag: 'Descriptive Statistics' },
      { title: 'Measures of Dispersion', description: 'Range, variance, standard deviation and coefficient of variation.', tag: 'Descriptive Statistics' },
      { title: 'Box-and-Whisker Plot', description: 'Quartiles, IQR, whiskers and outlier detection.', tag: 'Visualization' },
    ],
  },
  {
    code: 'STT 163',
    name: 'Linear Algebra',
    semester: 'Level 1 · Semester 2',
    topics: [
      { title: 'Vectors and Matrices', description: 'Representing vectors and matrix operations.', tag: 'Foundations' },
      { title: 'Determinants', description: 'Determinants, properties and geometric meaning.', tag: 'Matrices' },
      { title: 'Eigenvalues and Eigenvectors', description: 'Understanding directions preserved by a transformation.', tag: 'Transformation' },
    ],
  },
  {
    code: 'STT 165',
    name: 'Numerical Analysis and Simulation',
    semester: 'Level 1 · Semester 2',
    topics: [
      { title: 'Errors and Approximation', description: 'Absolute, relative and percentage errors.', tag: 'Numerical Methods' },
      { title: 'Root Finding', description: 'Bisection and Newton–Raphson methods.', tag: 'Numerical Methods' },
      { title: 'Numerical Integration', description: 'Trapezoidal and Simpson’s rules.', tag: 'Integration' },
    ],
  },
  {
    code: 'STT 251',
    name: 'Sampling Distributions',
    semester: 'Level 2 · Semester 1',
    topics: [
      { title: 'Random Sample', description: 'Independent and identically distributed observations.', tag: 'Foundations' },
      { title: 'Transformation of Variables', description: 'Transformations and the Jacobian method.', tag: 'Probability' },
      { title: 'Sampling Distribution of Mean', description: 'How sample means vary from sample to sample.', tag: 'Sampling' },
      { title: 't, Chi-square and F Distributions', description: 'Three important sampling distributions and their uses.', tag: 'Distributions' },
    ],
  },
]

export const roadmaps = [
  { title: 'Data Engineering', level: 'Beginner → Job-ready', duration: '6–12 months', steps: ['Python fundamentals', 'SQL and relational databases', 'Linux and Git', 'Data processing with Pandas', 'ETL / ELT pipelines', 'Airflow, Spark and cloud', 'Portfolio projects'] },
  { title: 'Data Science', level: 'Beginner → Intermediate', duration: '6–9 months', steps: ['Python and Jupyter', 'Statistics and probability', 'SQL and data cleaning', 'Exploratory data analysis', 'Visualization and storytelling', 'Machine learning foundations', 'End-to-end projects'] },
  { title: 'Statistics Foundations', level: 'Academic learning path', duration: 'Self-paced', steps: ['Descriptive statistics', 'Probability theory', 'Random variables', 'Probability distributions', 'Sampling distributions', 'Statistical inference', 'Regression and modeling'] },
]

export const pdfs = [
  { title: 'Fundamentals of Mathematical Statistics', author: 'S. C. Gupta & V. K. Kapoor', course: 'Statistics', fileId: '' },
  { title: 'Course lecture notes', author: 'Add your own Google Drive PDF link', course: 'General', fileId: '' },
]
