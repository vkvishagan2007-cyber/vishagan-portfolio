import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Resume from './components/Resume.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  if (window.location.pathname !== '/')
    return <main className="hero wrap"><div><h1>404</h1><p>This page does not exist.</p><a className="btn" href="/">Go home</a></div></main>
  return (
    <>
      <Navbar />
      <main><Hero /><About /><Skills /><Projects /><Education /><Resume /><Contact /></main>
      <Footer />
    </>
  )
}
