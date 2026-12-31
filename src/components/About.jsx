
import { ArrowUpRight, Code2 } from 'lucide-react'

function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-header">
        <span className="section-label">01 — ABOUT ME</span>
        <span className="about-year">GET TO KNOW ME</span>
      </div>

      <div className="about-content">

        <div className="about-heading">
          <h2>
            A little
            <br />
            <span>about me.</span>
          </h2>

          <div className="about-symbol">
            <Code2 size={65} strokeWidth={1} />
          </div>
        </div>

        <div className="about-description">

          <h3>
            I'm Vishal Mahor, a developer
            who loves creating things for the web.
          </h3>

          <p>
            I'm passionate about building modern,
            user-friendly web applications and
            exploring new technologies.
          </p>

          <p>
            My current focus is on strengthening
            my skills in React, JavaScript,
            Node.js and MongoDB while working
            on practical projects.
          </p>

          <p>
            I believe in continuous learning,
            solving problems and turning creative
            ideas into useful digital experiences.
          </p>

          <a href="#projects" className="about-link">
            Discover my work
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>

      <div className="about-footer">
        <span>CURIOUS MIND.</span>
        <span>CONTINUOUS LEARNING.</span>
        <span>CREATIVE DEVELOPMENT.</span>
      </div>

    </section>
  )
}

export default About
