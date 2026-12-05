# Study Sphere: recreate EXACTLY, part 1 of 5

You are a senior front-end engineer recreating a finished project called **Study Sphere** (React 18 + TypeScript strict + Vite 6 + react-router-dom 6 HashRouter + lucide-react + plain CSS + vitest). The work is split into 5 small parts. This message is **only part 1: Project setup, config and data**.

## Rules
1. Create ONLY the files listed below, at the exact paths, with the exact contents shown. Do not rename, reformat, "improve", add or omit anything.
2. Do not create any other file and do not touch files from other parts. If a file from an earlier part already exists, leave it unchanged.
3. No new dependencies, no new features, no placeholder content, no redesign.
4. Run `npm install` and make sure it succeeds. Do NOT run the build yet (the app files do not exist yet).
5. When done, reply with a short list of the files you created and any problem you hit. Then STOP and wait for part 2. Do not continue on your own.

## FILES

### `package.json`
```json
{
  "name": "study-sphere",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.28.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.7.2",
    "vite": "^6.0.1",
    "vitest": "^2.1.8"
  }
}
```

### `vite.config.ts`
```ts

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Study-Sphere/',
})
```

### `tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": [
    "src"
  ]
}
```

### `index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f5f6f2" />
    <meta name="description" content="Study Sphere: a visual academic library for statistics and mathematics." />
    <link rel="icon" type="image/svg+xml" href="%BASE_URL%favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
    <title>Study Sphere</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### `public/favicon.svg`
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#14213d"/><path d="M4 24 C10 24 11 8 16 8 C21 8 22 24 28 24" fill="none" stroke="#ffd23f" stroke-width="2.6" stroke-linecap="round"/></svg>
```

### `.gitignore`
```text
node_modules
dist
*.tsbuildinfo
```

### `.github/workflows/deploy.yml`
```yaml

name: Deploy Study Sphere

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: Test
        run: npm test

      - name: Build
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

### `src/vite-env.d.ts`
```ts
/// <reference types="vite/client" />
```

### `src/data/types.ts`
```ts
/** Level → Semester → Course → Topic. Add content by editing data files only. */
export type TopicStatus = 'outline' | 'draft' | 'ready'

export interface Topic {
  slug: string // unique within its course
  title: string
  summary: string
  tag: string
  status: TopicStatus
}

export interface Course {
  id: string // globally unique, used in URLs, e.g. "stt-101"
  code: string
  name: string
  topics: Topic[]
}

export interface Semester {
  number: number
  courses: Course[]
}

export interface Level {
  number: number
  semesters: Semester[]
}

/** A course with its position in the hierarchy resolved. */
export interface CourseRef extends Course {
  level: number
  semester: number
}
```

### `src/data/academic.ts`
```ts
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
```

### `src/data/index.ts`
```ts
import { levels } from './academic'
import type { CourseRef, Topic } from './types'

export { levels }
export type { Topic, CourseRef, TopicStatus } from './types'

export const allCourses: CourseRef[] = levels.flatMap(l =>
  l.semesters.flatMap(s => s.courses.map(c => ({ ...c, level: l.number, semester: s.number }))),
)

export const semesterLabel = (level: number, semester: number) => `Level ${level}, Semester ${semester}`

export const findCourse = (id: string) => allCourses.find(c => c.id === id)

export function findTopic(courseId: string, slug: string) {
  const course = findCourse(courseId)
  const index = course ? course.topics.findIndex(t => t.slug === slug) : -1
  if (!course || index < 0) return undefined
  return {
    course,
    topic: course.topics[index],
    prev: course.topics[index - 1] as Topic | undefined,
    next: course.topics[index + 1] as Topic | undefined,
    index,
  }
}

export const topicPath = (courseId: string, slug: string) => `/course/${courseId}/${slug}`

export interface SearchHit {
  kind: 'course' | 'topic'
  title: string
  context: string
  to: string
}

/** Case-insensitive search over course names/codes and topic titles. */
export function searchAcademic(query: string, limit = 8): SearchHit[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const hits: SearchHit[] = []
  for (const c of allCourses) {
    if ((c.name + ' ' + c.code).toLowerCase().includes(q))
      hits.push({ kind: 'course', title: c.name, context: `${c.code} · ${semesterLabel(c.level, c.semester)}`, to: `/course/${c.id}` })
  }
  for (const c of allCourses)
    for (const t of c.topics)
      if ((t.title + ' ' + t.tag + ' ' + t.summary).toLowerCase().includes(q))
        hits.push({ kind: 'topic', title: t.title, context: c.name, to: topicPath(c.id, t.slug) })
  return hits.slice(0, limit)
}
```

### `src/data/roadmaps.ts`
```ts
export interface Roadmap { title: string; level: string; duration: string; steps: string[] }

// Starter roadmaps. Stages, prerequisites and progress tracking arrive in Phase 5.
export const roadmaps: Roadmap[] = [
  { title: 'Statistics Foundations', level: 'Academic learning path', duration: 'Self-paced', steps: ['Descriptive statistics', 'Probability theory', 'Random variables', 'Probability distributions', 'Sampling distributions', 'Statistical inference', 'Regression and modeling'] },
  { title: 'Data Science', level: 'Beginner to intermediate', duration: '6–9 months', steps: ['Python and Jupyter', 'Statistics and probability', 'SQL and data cleaning', 'Exploratory data analysis', 'Visualization and storytelling', 'Machine learning foundations', 'End-to-end projects'] },
  { title: 'Data Engineering', level: 'Beginner to job-ready', duration: '6–12 months', steps: ['Python fundamentals', 'SQL and relational databases', 'Linux and Git', 'Data processing with Pandas', 'ETL / ELT pipelines', 'Airflow, Spark and cloud', 'Portfolio projects'] },
]
```

### `src/data/pdfs.ts`
```ts
export interface PdfEntry { title: string; author?: string; url: string }

// Predefined PDFs (shown to everyone). Personal links are stored in the browser.
export const pdfs: PdfEntry[] = []
```

### `src/lib/storage.ts`
```ts
import { useCallback, useState } from 'react'

/** Read JSON from localStorage; fall back safely if missing, corrupt or blocked. */
export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeJson(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false // storage full or blocked (e.g. private mode)
  }
}

/** useState that persists to localStorage. Returns [value, set, saveFailed]. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => readJson(key, initial))
  const [failed, setFailed] = useState(false)
  const set = useCallback((next: T) => {
    setValue(next)
    setFailed(!writeJson(key, next))
  }, [key])
  return [value, set, failed] as const
}
```

### `src/lib/normal.ts`
```ts
/** Normal density and the probability within ±k standard deviations. */
export const normalPdf = (x: number, mu: number, sigma: number) =>
  Math.exp(-0.5 * ((x - mu) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI))

/** Error function (Abramowitz–Stegun 7.1.26, |error| < 1.5e-7). */
export function erf(x: number) {
  const s = Math.sign(x)
  const t = 1 / (1 + 0.3275911 * Math.abs(x))
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)
  return s * y
}

export const normalCdf = (x: number, mu = 0, sigma = 1) => 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)))
export const withinK = (k: number) => normalCdf(k) - normalCdf(-k)
```
