import { useMemo, useState } from 'react'
import { NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight, BookOpen, Bookmark, ChartNoAxesCombined, ChevronRight, CircleHelp,
  FileText, GraduationCap, LayoutDashboard, Library, Menu, NotebookPen, Search,
  Sparkles, X, Route as RouteIcon, ExternalLink, Plus, Trash2, PanelTop
} from 'lucide-react'
import { courses, pdfs, roadmaps, type Topic } from './data'

const navItems = [
  { to: '/', label: 'Home', icon: LayoutDashboard },
  { to: '/library', label: 'Academic Library', icon: Library },
  { to: '/roadmaps', label: 'Roadmaps', icon: RouteIcon },
  { to: '/notes', label: 'My Notes', icon: NotebookPen },
  { to: '/pdfs', label: 'PDF Library', icon: FileText },
]

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('vlh-notes') || '[]') as { id: number; title: string; body: string }[] }
    catch { return [] }
  })
  const saveNotes = (next: typeof notes) => {
    setNotes(next)
    localStorage.setItem('vlh-notes', JSON.stringify(next))
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark"><GraduationCap size={22} /></span>
          <span><b>Visual Learning</b><small>HUB</small></span>
        </NavLink>
        <nav className="desktop-nav">
          {navItems.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}><item.icon size={16}/>{item.label}</NavLink>)}
        </nav>
        <div className="top-actions">
          <label className="top-search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search topics..." onKeyDown={e => { if(e.key === 'Enter') window.location.href = '/library' }}/><kbd>⌕</kbd></label>
          <button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>
      {mobileOpen && <nav className="mobile-nav">{navItems.map(item => <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)}><item.icon size={17}/>{item.label}</NavLink>)}</nav>}
      <main>
        <Routes>
          <Route path="/" element={<Home notesCount={notes.length}/>} />
          <Route path="/library" element={<LibraryPage query={query}/>} />
          <Route path="/course/:code" element={<CoursePage/>}/>
          <Route path="/topic/:title" element={<TopicPage/>}/>
          <Route path="/roadmaps" element={<RoadmapsPage/>}/>
          <Route path="/notes" element={<NotesPage notes={notes} saveNotes={saveNotes}/>}/>
          <Route path="/pdfs" element={<PdfsPage/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </main>
      <footer><span>© 2026 Visual Learning Hub</span><span>Built for curious minds · Static by design</span></footer>
    </div>
  )
}

function Home({ notesCount }: {notesCount:number}) {
  return <div className="page">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/> YOUR PERSONAL ACADEMIC SPACE</div>
        <h1>Understand better.<br/><em>Visualize everything.</em></h1>
        <p>A personal library for your university topics, interactive learning paths, notes and study materials — all in one place.</p>
        <div className="hero-buttons"><NavLink className="button primary" to="/library">Explore library <ArrowRight size={17}/></NavLink><NavLink className="button secondary" to="/roadmaps">View roadmaps</NavLink></div>
        <div className="hero-meta"><span><i className="dot"/> Static & lightweight</span><span><i className="dot purple"/> Your own knowledge base</span></div>
      </div>
      <div className="hero-art">
        <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
        <div className="float-card card-main">
          <div className="mini-label">PROBABILITY DISTRIBUTION</div>
          <svg viewBox="0 0 360 190" role="img" aria-label="Normal distribution curve">
            <path d="M22 154 H340" stroke="#d9deea" strokeWidth="1.5"/>
            <path d="M30 154 C80 154 91 147 117 104 C143 59 156 24 181 24 C206 24 220 60 245 104 C271 147 286 154 332 154" fill="none" stroke="#6658d3" strokeWidth="4" strokeLinecap="round"/>
            <path d="M30 154 C80 154 91 147 117 104 C143 59 156 24 181 24 C206 24 220 60 245 104 C271 147 286 154 332 154 L332 154 L30 154Z" fill="#e9e6ff" opacity=".8"/>
            <path d="M181 24 V154" stroke="#9c91e8" strokeDasharray="4 5"/>
            <text x="181" y="174" textAnchor="middle" fill="#7a8193" fontSize="11">μ</text>
            <text x="29" y="174" fill="#7a8193" fontSize="10">−3σ</text><text x="325" y="174" fill="#7a8193" fontSize="10">+3σ</text>
          </svg>
          <div className="chart-legend"><span><i/> Normal curve</span><b>μ = 0 · σ = 1</b></div>
        </div>
        <div className="float-card card-note"><span className="note-icon"><NotebookPen size={17}/></span><div><b>My study notes</b><small>{notesCount} saved · on this device</small></div></div>
        <div className="float-card card-tag"><ChartNoAxesCombined size={16}/> Learn by seeing</div>
      </div>
    </section>
    <section className="section-block">
      <div className="section-heading"><div><div className="eyebrow">START EXPLORING</div><h2>Your learning space</h2><p>Choose where you want to continue.</p></div></div>
      <div className="feature-grid">
        <FeatureCard to="/library" icon={<BookOpen/>} title="Academic Library" desc="Browse by level, semester, course and topic." count={`${courses.length} sample courses`} tone="lavender"/>
        <FeatureCard to="/roadmaps" icon={<RouteIcon/>} title="Learning Roadmaps" desc="Follow a structured path towards a skill or goal." count={`${roadmaps.length} learning paths`} tone="peach"/>
        <FeatureCard to="/notes" icon={<NotebookPen/>} title="My Notes" desc="Write and keep your personal topic-wise notes." count="Saved in your browser" tone="mint"/>
        <FeatureCard to="/pdfs" icon={<FileText/>} title="PDF Library" desc="Keep your Google Drive study materials organized." count="Drive-linked documents" tone="blue"/>
      </div>
    </section>
    <section className="bottom-callout"><div className="callout-icon"><Bookmark/></div><div><b>Build your own knowledge base</b><p>Add topics once, revisit them whenever you need. No account or backend required.</p></div><NavLink to="/library" className="text-link">Browse topics <ArrowRight size={16}/></NavLink></section>
  </div>
}

function FeatureCard({to,icon,title,desc,count,tone}:{to:string;icon:React.ReactNode;title:string;desc:string;count:string;tone:string}) {
  return <NavLink to={to} className="feature-card"><div className={`feature-icon ${tone}`}>{icon}</div><div className="feature-title">{title}<ArrowRight size={16}/></div><p>{desc}</p><small>{count}</small></NavLink>
}

function PageHeading({eyebrow,title,desc}:{eyebrow:string;title:string;desc:string}) {
  return <div className="page-heading"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>
}

function LibraryPage({query}:{query:string}) {
  const [semester,setSemester] = useState('All')
  const semesters = ['All', ...Array.from(new Set(courses.map(c=>c.semester)))]
  const filtered = courses.filter(c => (semester === 'All' || c.semester === semester) && (c.name+' '+c.code+' '+c.topics.map(t=>t.title).join(' ')).toLowerCase().includes(query.toLowerCase()))
  return <div className="page inner-page">
    <PageHeading eyebrow="ACADEMIC LIBRARY" title="Explore your courses" desc="Move from semester to course, then open a topic to explore its concepts and visual explanations."/>
    <div className="filter-row"><div className="filter-label">Filter by semester</div><div className="pills">{semesters.map(s=><button key={s} onClick={()=>setSemester(s)} className={semester===s?'pill selected':'pill'}>{s}</button>)}</div></div>
    <div className="course-grid">{filtered.map(course=><NavLink className="course-card" to={`/course/${encodeURIComponent(course.code)}`} key={course.code}><div className="course-card-top"><span className="course-code">{course.code}</span><span className="course-arrow"><ArrowRight size={16}/></span></div><h3>{course.name}</h3><p>{course.semester}</p><div className="course-card-bottom"><span><BookOpen size={14}/> {course.topics.length} topics</span><span>Open course <ChevronRight size={14}/></span></div></NavLink>)}</div>
    {filtered.length===0 && <div className="empty-state"><Search/><b>No matching course or topic</b><span>Try another search phrase.</span></div>}
    <div className="content-note"><CircleHelp size={17}/><span>These are starter examples. Replace or extend them with your actual HSTU syllabus and verified study content.</span></div>
  </div>
}

function CoursePage() {
  const {code=''} = useParams()
  const course = courses.find(c=>c.code===decodeURIComponent(code))
  if(!course) return <NotFound/>
  return <div className="page inner-page">
    <div className="breadcrumbs"><NavLink to="/library">Academic Library</NavLink><ChevronRight size={14}/><span>{course.code}</span></div>
    <PageHeading eyebrow={course.semester.toUpperCase()} title={course.name} desc={`${course.code} · ${course.topics.length} topics in this starter course.`}/>
    <div className="topic-list">{course.topics.map((topic,i)=><NavLink to={`/topic/${encodeURIComponent(topic.title)}`} className="topic-row" key={topic.title}><span className="topic-number">{String(i+1).padStart(2,'0')}</span><span className="topic-copy"><b>{topic.title}</b><small>{topic.description}</small></span><span className="topic-tag">{topic.tag}</span><ChevronRight size={17}/></NavLink>)}</div>
  </div>
}

function TopicPage() {
  const {title=''} = useParams()
  const topic = courses.flatMap(c=>c.topics).find(t=>t.title===decodeURIComponent(title))
  if(!topic) return <NotFound/>
  return <div className="page inner-page">
    <div className="breadcrumbs"><NavLink to="/library">Academic Library</NavLink><ChevronRight size={14}/><span>{topic.title}</span></div>
    <div className="topic-detail">
      <div className="eyebrow">TOPIC OVERVIEW · {topic.tag.toUpperCase()}</div>
      <h1>{topic.title}</h1><p className="lead">{topic.description}</p>
      <div className="topic-placeholder"><div className="placeholder-icon"><ChartNoAxesCombined size={30}/></div><h3>Visualization workspace</h3><p>This is where the topic’s verified explanation, formulas, diagrams and interactive graph will appear.</p><div className="placeholder-grid"><span>Concept explanation</span><span>Mathematical form</span><span>Interactive graph</span><span>Worked examples</span></div></div>
      <div className="topic-actions"><NavLink className="button primary" to="/notes"><NotebookPen size={16}/> Open my notes</NavLink><NavLink className="button secondary" to="/pdfs"><FileText size={16}/> Related PDFs</NavLink></div>
    </div>
  </div>
}

function RoadmapsPage() {
  const [active,setActive] = useState(0)
  const roadmap = roadmaps[active]
  return <div className="page inner-page">
    <PageHeading eyebrow="LEARNING PATHS" title="Choose a direction" desc="A roadmap turns a big goal into smaller, ordered steps. Follow at your own pace."/>
    <div className="roadmap-layout"><div className="roadmap-menu">{roadmaps.map((r,i)=><button key={r.title} onClick={()=>setActive(i)} className={active===i?'roadmap-choice active':'roadmap-choice'}><span className="roadmap-choice-icon"><RouteIcon size={18}/></span><span><b>{r.title}</b><small>{r.level}</small></span><ChevronRight size={16}/></button>)}</div><div className="roadmap-detail"><div className="roadmap-detail-head"><span className="course-code">LEARNING ROADMAP</span><span className="duration">{roadmap.duration}</span></div><h2>{roadmap.title}</h2><p>{roadmap.level}</p><div className="roadmap-steps">{roadmap.steps.map((s,i)=><div className="roadmap-step" key={s}><span className="step-index">{String(i+1).padStart(2,'0')}</span><div><b>{s}</b><small>{i===0?'Start here':`Complete step ${i} before moving forward`}</small></div>{i===0&&<span className="start-label">START</span>}</div>)}</div></div></div>
    <div className="content-note"><CircleHelp size={17}/><span>Roadmaps are guidance, not rigid rules. Adjust the sequence based on your current knowledge and goals.</span></div>
  </div>
}

type Note = {id:number;title:string;body:string}
function NotesPage({notes,saveNotes}:{notes:Note[];saveNotes:(n:Note[])=>void}) {
  const [title,setTitle] = useState('')
  const [body,setBody] = useState('')
  const [editing,setEditing] = useState<number|null>(null)
  const submit = () => {
    if(!title.trim() && !body.trim()) return
    const next = editing===null ? [...notes,{id:Date.now(),title:title.trim()||'Untitled note',body}] : notes.map(n=>n.id===editing?{...n,title:title.trim()||'Untitled note',body}:n)
    saveNotes(next); setTitle('');setBody('');setEditing(null)
  }
  const edit = (n:Note) => {setEditing(n.id);setTitle(n.title);setBody(n.body);window.scrollTo({top:0,behavior:'smooth'})}
  return <div className="page inner-page">
    <PageHeading eyebrow="PERSONAL WORKSPACE" title="My study notes" desc="Keep your own explanations, formulas and reminders. Notes are saved locally in this browser."/>
    <div className="notes-layout"><section className="note-editor"><div className="editor-head"><span><NotebookPen size={17}/> {editing===null?'Create a note':'Edit note'}</span><span className="local-label">LOCAL ONLY</span></div><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Note title (e.g. Central Limit Theorem)"/><textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your explanation, formulas, examples or revision reminders here..."/><div className="editor-footer"><small>Saved only on this device and browser.</small><button className="button primary" onClick={submit}><Plus size={16}/>{editing===null?'Save note':'Update note'}</button></div></section><section className="saved-notes"><div className="saved-heading"><b>Saved notes</b><span>{notes.length} total</span></div>{notes.length===0?<div className="empty-state"><NotebookPen/><b>No notes yet</b><span>Your saved notes will appear here.</span></div>:notes.map(n=><article className="saved-note" key={n.id}><div><b>{n.title}</b><p>{n.body.slice(0,150)||'No note content'}{n.body.length>150?'…':''}</p></div><div className="note-tools"><button aria-label="Edit note" onClick={()=>edit(n)}><NotebookPen size={15}/></button><button aria-label="Delete note" onClick={()=>saveNotes(notes.filter(x=>x.id!==n.id))}><Trash2 size={15}/></button></div></article>)}</section></div>
  </div>
}

function PdfsPage() {
  const [links,setLinks] = useState(() => {try{return JSON.parse(localStorage.getItem('vlh-pdfs')||'[]') as {title:string;url:string}[]}catch{return []}})
  const [title,setTitle] = useState('')
  const [url,setUrl] = useState('')
  const add = () => {if(!title.trim()||!url.trim())return;const next=[...links,{title:title.trim(),url:url.trim()}];setLinks(next);localStorage.setItem('vlh-pdfs',JSON.stringify(next));setTitle('');setUrl('')}
  const all = [...pdfs.filter(p=>p.fileId),...links]
  return <div className="page inner-page">
    <PageHeading eyebrow="STUDY MATERIALS" title="PDF library" desc="Add Google Drive share links to keep your books and lecture notes organized here."/>
    <div className="pdf-add"><div className="pdf-add-title"><Plus size={17}/> Add a Google Drive PDF</div><div className="pdf-fields"><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="PDF title"/><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="Google Drive share URL"/><button className="button primary" onClick={add}>Add PDF</button></div><small>Set the Drive file permission to “Anyone with the link – Viewer”.</small></div>
    <div className="pdf-list">{all.map((p:any,i)=><div className="pdf-row" key={i}><span className="pdf-icon"><FileText/></span><div><b>{p.title}</b><small>{p.author||'Google Drive document'}</small></div><a className="button secondary small-button" href={p.url||`https://drive.google.com/file/d/${p.fileId}/preview`} target="_blank" rel="noreferrer">Open PDF <ExternalLink size={14}/></a></div>)}</div>
    {all.length===0&&<div className="empty-state"><FileText/><b>Your PDF library is empty</b><span>Add a Drive share link above to get started.</span></div>}
  </div>
}

function NotFound(){return <div className="page inner-page"><div className="empty-state"><PanelTop/><b>Page not found</b><NavLink className="text-link" to="/">Back to home <ArrowRight size={15}/></NavLink></div></div>}

export default App
