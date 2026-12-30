export default function Resume() {
  return (
    <section id="resume" className="wrap">
      <h2>Resume</h2>
      <article className="card">
        <h3>Vishagan K, Computer Science and Engineering</h3>
        <p>Education, skills, projects and certifications in one PDF.</p>
        <div className="actions">
          <a className="btn" href="/resume.pdf" download="Vishagan_K_Resume.pdf">Download resume</a>
          <a className="btn ghost" href="/resume.pdf" target="_blank" rel="noreferrer">View resume</a>
        </div>
      </article>
    </section>
  )
}
