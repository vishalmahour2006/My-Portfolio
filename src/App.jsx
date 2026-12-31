
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journal from './components/Journal'
import Contact from './components/Contact'
import Footer from './components/Footer'

import './App.css'

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
