import { useState } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { profile } from '../data.js'

export function Socials() {
  return (
    <div className="socials">
      {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>}
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
      <a href={`mailto:${profile.email}`} aria-label="Email"><FaEnvelope /></a>
    </div>
  )
}

export default function Hero() {
  const [noPhoto, setNoPhoto] = useState(false)
  return (
    <section id="home" className="hero wrap">
      <div className="intro">
        <h1>Hello, I'm {profile.name}</h1>
        <h2>{profile.role}</h2>
        <p>I'm a Computer Science Engineering student passionate about building modern web applications and solving real-world problems through technology.</p>
        <div className="actions">
          <a className="btn" href="/resume.pdf" download="Vishagan_K_Resume.pdf">Download resume</a>
          <a className="btn ghost" href="#projects">View projects</a>
          <a className="btn ghost" href="#contact">Contact me</a>
        </div>
        <Socials />
      </div>
      <div className="photo">
        {noPhoto ? <span>{profile.initials}</span> : <img src="/profile.png" alt={profile.name} onError={() => setNoPhoto(true)} />}
      </div>
    </section>
  )
}
