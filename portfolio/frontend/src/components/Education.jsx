import { education, certifications } from '../data.js'

export default function Education() {
  return (
    <section id="education" className="wrap">
      <h2>Education</h2>
      <ol className="timeline">
        {education.map(e => <li key={e.title}><h3>{e.title}</h3><p>{e.place}</p><p>{e.meta}</p></li>)}
      </ol>
      <h3>Certifications and workshops</h3>
      <ul className="list">{certifications.map(c => <li key={c}>{c}</li>)}</ul>
    </section>
  )
}
