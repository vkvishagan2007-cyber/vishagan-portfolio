import { FaArrowUp } from 'react-icons/fa'
import { profile } from '../data.js'
import { Socials } from './Hero.jsx'

export default function Footer() {
  return (
    <footer className="wrap">
      <div><strong>{profile.name}</strong><p>Building useful things for the web.</p><p>{profile.email}</p></div>
      <Socials />
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href="#home" className="btn ghost"><FaArrowUp /> Back to top</a>
    </footer>
  )
}
