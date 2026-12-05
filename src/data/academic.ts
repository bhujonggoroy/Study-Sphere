import type { Level } from './types'

// NOTE: placement of courses in levels/semesters and the topic lists are
// starter content. Verify against the official syllabus before relying on them.
export const levels: Level[] = [
  {
    number: 1,
    semesters: [
      {
        number: 1,
        courses: [
          {
            id: 'stt-101',
            code: 'STT 101',
            name: 'Introduction to Statistics',
            topics: [
              { slug: 'types-of-data', title: 'Types of Data', summary: 'Qualitative, quantitative, discrete and continuous data.', tag: 'Foundations', status: 'outline' },
              { slug: 'frequency-distribution', title: 'Frequency Distribution', summary: 'Organizing observations into a useful frequency table.', tag: 'Descriptive Statistics', status: 'outline' },
              { slug: 'central-tendency', title: 'Measures of Central Tendency', summary: 'Mean, median and mode with practical examples.', tag: 'Descriptive Statistics', status: 'outline' },
              { slug: 'dispersion', title: 'Measures of Dispersion', summary: 'Range, variance, standard deviation and coefficient of variation.', tag: 'Descriptive Statistics', status: 'outline' },
              { slug: 'box-and-whisker-plot', title: 'Box-and-Whisker Plot', summary: 'Quartiles, IQR, whiskers and outlier detection.', tag: 'Visualization', status: 'outline' },
            ],
          },
        ],
      },
      {
        number: 2,
        courses: [
          {
            id: 'stt-163',
            code: 'STT 163',
            name: 'Linear Algebra',
            topics: [
              { slug: 'vectors-and-matrices', title: 'Vectors and Matrices', summary: 'Representing vectors and matrix operations.', tag: 'Foundations', status: 'outline' },
              { slug: 'determinants', title: 'Determinants', summary: 'Determinants, properties and geometric meaning.', tag: 'Matrices', status: 'outline' },
              { slug: 'eigenvalues-and-eigenvectors', title: 'Eigenvalues and Eigenvectors', summary: 'Directions preserved by a linear transformation.', tag: 'Transformation', status: 'outline' },
            ],
          },
          {
            id: 'stt-165',
            code: 'STT 165',
            name: 'Numerical Analysis and Simulation',
            topics: [
              { slug: 'errors-and-approximation', title: 'Errors and Approximation', summary: 'Absolute, relative and percentage errors.', tag: 'Numerical Methods', status: 'outline' },
              { slug: 'root-finding', title: 'Root Finding', summary: 'Bisection and Newton–Raphson methods.', tag: 'Numerical Methods', status: 'outline' },
              { slug: 'numerical-integration', title: 'Numerical Integration', summary: 'Trapezoidal and Simpson’s rules.', tag: 'Integration', status: 'outline' },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 2,
    semesters: [
      {
        number: 1,
        courses: [
          {
            id: 'stt-251',
            code: 'STT 251',
            name: 'Sampling Distributions',
            topics: [
              { slug: 'random-sample', title: 'Random Sample', summary: 'Independent and identically distributed observations.', tag: 'Foundations', status: 'outline' },
              { slug: 'transformation-of-variables', title: 'Transformation of Variables', summary: 'Transformations and the Jacobian method.', tag: 'Probability', status: 'outline' },
              { slug: 'sampling-distribution-of-mean', title: 'Sampling Distribution of the Mean', summary: 'How sample means vary from sample to sample.', tag: 'Sampling', status: 'outline' },
              { slug: 't-chi-square-f', title: 't, Chi-square and F Distributions', summary: 'Three important sampling distributions and their uses.', tag: 'Distributions', status: 'outline' },
            ],
          },
        ],
      },
    ],
  },
]
