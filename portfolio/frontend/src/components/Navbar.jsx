import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { profile } from '../data.js'

const links = ['home', 'about', 'skills', 'projects', 'education', 'resume', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  // Highlight the section crossing the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    links.forEach(id => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="nav">
      <nav className="wrap">
        <a className="logo" href="#home">{profile.initials}</a>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
        <ul className={open ? 'open' : ''}>
          {links.map(id => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
