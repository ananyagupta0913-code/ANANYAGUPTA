import { useEffect, useState } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { ExternalLink } from 'lucide-react'
import { Section } from './ui'
import { site } from '../data/site'
import { projectDetails } from '../data/projects'
const filters = { 'Python': ['python'], 'Web Development': ['html','css','javascript','web','web-development'], 'Data Science': ['data-science','data-analysis','jupyter notebook'], 'AI/ML': ['machine-learning','ai','deep-learning','nlp'] }
const toProject = r => {
  const extra = projectDetails[r.name] || {}
  const tech = extra.tech || [...new Set([r.language, ...(r.topics || []).filter(t => t !== 'portfolio')].filter(Boolean))]
  return { title: r.name.replace(/[-_]/g, ' '), description: r.description, url: r.html_url, demo: r.homepage, ...extra, tech }
}
export default function Projects() {
  const [state, setState] = useState({ status: 'loading', list: [] }), [filter, setFilter] = useState('All')
  useEffect(() => {
    fetch(`https://api.github.com/users/${site.githubUser}/repos?per_page=100&sort=updated`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(repos => setState({ status: 'ok', list: repos.filter(r => !r.fork && !r.archived && r.size > 0 && r.topics?.includes('portfolio')).map(toProject) }))
      .catch(() => setState({ status: 'error', list: [] }))
  }, [])
  const has = (p, f) => p.tech.some(t => filters[f].includes(t.toLowerCase()))
  const shown = state.list.filter(p => filter === 'All' || has(p, filter))
  return (
    <Section id="projects" title="Projects">
      {state.list.length > 3 && <div className="mb-6 flex flex-wrap gap-2">{['All', ...Object.keys(filters).filter(f => state.list.some(p => has(p, f)))].map(f =>
        <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`btn ${filter === f ? 'primary' : ''}`}>{f}</button>)}</div>}
      {!shown.length && <div className="rounded-2xl border border-dashed border-line p-8 text-soft" role="status">
        <p className="mb-4">{state.status === 'loading' ? 'Loading projects from GitHub…' : state.status === 'error' ? 'Projects couldn’t be loaded from GitHub right now.' : 'Selected projects will appear here soon.'}</p>
        <a className="btn" href={site.github} target="_blank" rel="noreferrer"><FaGithub/>Visit GitHub</a></div>}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map(p =>
        <article key={p.url} className="card flex flex-col overflow-hidden !p-0">
          {p.image ? <img src={p.image} alt="" loading="lazy" className="aspect-video object-cover"/> : <div className="grid aspect-video place-items-center bg-linear-to-br from-violet/30 to-blue/10 font-display text-4xl">{p.title[0].toUpperCase()}</div>}
          <div className="flex grow flex-col gap-4 p-5">
            <h3 className="text-xl font-semibold capitalize">{p.title}</h3>
            {p.description && <p className="text-sm text-soft">{p.description}</p>}
            {p.features && <ul className="list-disc pl-5 text-sm text-soft">{p.features.map(f => <li key={f}>{f}</li>)}</ul>}
            <div className="flex flex-wrap gap-2">{p.tech.map(t => <span key={t} className="tag">{t}</span>)}</div>
            <div className="mt-auto flex gap-3"><a className="btn" href={p.url} target="_blank" rel="noreferrer"><FaGithub/>GitHub</a>
              {p.demo && <a className="btn primary" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/>Live Demo</a>}</div>
          </div>
        </article>)}
      </div>
    </Section>
  )
}
