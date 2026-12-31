
import { ArrowDown, ArrowUpRight, Code2 } from 'lucide-react'

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <p className="hero-tag">
          <Code2 size={17} />
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <h1 className="hero-title">
          Building
          <br />
          Digital
          <br />
          <span>Experiences.</span>
        </h1>

        <h2 className="hero-subtitle">
          Hi, I'm Vishal Mahor.
          <br />
          Full Stack Developer.
        </h2>

        <p className="hero-description">
          I build modern web applications using React,
          JavaScript and backend technologies.
          I enjoy turning ideas into meaningful
          digital experiences.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            Explore My Work
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-btn">
            Let's Talk
          </a>

        </div>

        <div className="hero-scroll">
          <ArrowDown size={16} />
          SCROLL TO EXPLORE
        </div>

      </div>

      {/* Visual area */}
     <div className="hero-visual">

  <div className="hero-circle">
    <img
       src={`${import.meta.env.BASE_URL}MyImage.png`}
      alt="Vishal Mahor"
      className="hero-portrait"
    />
  </div>

  <div className="hero-orbit"></div>

  <div className="hero-caption">
    <span>31 / 12</span>
    <span>THE DEVELOPER</span>
  </div>

</div>

    </section>
  )
} 

export default Hero
