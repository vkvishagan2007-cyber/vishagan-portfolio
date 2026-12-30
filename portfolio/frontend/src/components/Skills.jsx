import { SiC, SiPython, SiJavascript, SiReact, SiVite, SiTailwindcss, SiNodedotjs, SiExpress, SiPostgresql, SiJsonwebtokens } from 'react-icons/si'
import { skills } from '../data.js'

const icons = { C: SiC, Python: SiPython, JavaScript: SiJavascript, React: SiReact, Vite: SiVite, 'Tailwind CSS': SiTailwindcss, 'Node.js': SiNodedotjs, 'Express.js': SiExpress, PostgreSQL: SiPostgresql, JWT: SiJsonwebtokens }

export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <h2>Technical skills</h2>
      <div className="grid">
        {Object.entries(skills).map(([group, items]) => (
          <article className="card" key={group}>
            <h3>{group}</h3>
            <ul className="chips">
              {items.map(name => { const Icon = icons[name]; return <li key={name}>{Icon && <Icon />}{name}</li> })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
