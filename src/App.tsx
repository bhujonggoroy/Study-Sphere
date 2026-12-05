import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Library } from './pages/Library'
import { CoursePage } from './pages/CoursePage'
import { TopicPage } from './pages/TopicPage'
import { Roadmaps } from './pages/Roadmaps'
import { Notes } from './pages/Notes'
import { Pdfs } from './pages/Pdfs'
import { About } from './pages/About'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="library" element={<Library />} />
        <Route path="course/:courseId" element={<CoursePage />} />
        <Route path="course/:courseId/:topicSlug" element={<TopicPage />} />
        <Route path="roadmaps" element={<Roadmaps />} />
        <Route path="notes" element={<Notes />} />
        <Route path="pdfs" element={<Pdfs />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
