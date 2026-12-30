const cards = {
  'Career objective': 'To become a skilled Full Stack Developer and build scalable, user-friendly applications.',
  'Areas of interest': 'Web development, full-stack development, AI applications and software development.',
  Degree: 'B.E. Computer Science and Engineering',
  Location: 'Coimbatore (college)'
}

export default function About() {
  return (
    <section id="about" className="wrap">
      <h2>About me</h2>
      <p className="lead">I am a Computer Science and Engineering student with a strong interest in software development and modern web technologies. I enjoy learning new technologies, developing practical projects and improving my problem-solving skills.</p>
      <div className="grid">
        {Object.entries(cards).map(([title, text]) => <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
  )
}
