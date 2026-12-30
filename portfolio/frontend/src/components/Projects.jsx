import { projects } from '../data.js'

// A button without a URL shows as unavailable instead of a dead link
const Link = ({ url, label }) => url
  ? <a className="btn ghost" href={url} target="_blank" rel="noreferrer">{label}</a>
  : <span className="btn off">{label}: coming soon</span>

export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map(p => (
          <article className="card project" key={p.title}>
            <div className="shot">{p.image ? <img src={p.image} alt={p.title} /> : 'Screenshot placeholder'}</div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul className="chips">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
            <div className="actions"><Link url={p.github} label="GitHub" /><Link url={p.demo} label="Live demo" /></div>
          </article>
        ))}
      </div>
    </section>
  )
}
