import { PageHeading } from '../components/Bits'

export function About() {
  return (
    <div className="page narrow">
      <PageHeading title="About Study Sphere" desc="A personal visual knowledge library for university statistics and mathematics, open to classmates." />
      <div className="prose">
        <p>Each topic is meant to be understood by seeing it: adjustable graphs, step-by-step derivations and worked examples, not only paragraphs.</p>
        <h2>How it works</h2>
        <ul>
          <li>It is a static website. There are no accounts, servers or databases.</li>
          <li>Notes and PDF links you add are stored in this browser only. They do not sync between devices, and clearing site data removes them.</li>
          <li>PDFs stay in Google Drive. This site only keeps the links.</li>
        </ul>
        <h2>Install and offline use</h2>
        <p>You can install Study Sphere as an app using the “Install app” button in the top bar (or in the menu on mobile). On iPhone and iPad, tap Share in Safari and choose “Add to Home Screen”.</p>
        <p>After your first visit, the pages you have opened stay cached in your browser and keep working offline. External resources such as Google Fonts and Google Drive PDFs still require an internet connection, and your notes and PDF links stay in this browser without syncing to other devices.</p>
        <h2>Status</h2>
        <p>The site is being built in phases. Topics marked “Outline only” have a title and summary but no lesson content yet.</p>
        <p><a href="https://github.com/bhujonggoroy/Study-Sphere" target="_blank" rel="noreferrer">Source code on GitHub</a></p>
      </div>
    </div>
  )
}
