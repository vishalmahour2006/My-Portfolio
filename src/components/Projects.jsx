
const projects = [
  {
    number: "01",
    category: "PERSONAL PROJECT",
    title: "Developer Portfolio",
    description:
      "A personal portfolio website to showcase my skills, projects and development journey. Built while exploring React and modern frontend development.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Vite",
      "Lucide React",
    ],
    status: "In Progress",
    github: "https://github.com/vishalmahour2006",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="work">

      <div className="section-top">
        <span>03 — SELECTED WORK</span>
        <span>THINGS I'VE BUILT</span>
      </div>

      <div className="projects-heading">
        <h2>
          Selected
          <br />
          <span>works.</span>
        </h2>

        <p>
          Every project is an opportunity to learn,
          experiment and transform ideas into
          meaningful digital experiences.
        </p>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <div className="project-card-top">
              <span>{project.number} / 01</span>
              <span>{project.category}</span>
            </div>

            <div className="project-preview">
              <div className="preview-decoration">
                <span>VM.</span>
                <span>PORTFOLIO / 2026</span>
              </div>

              <div className="preview-content">
                <span>FULL STACK DEVELOPER</span>
                <h4>Building Digital Experiences.</h4>
                <span>VISHAL MAHOR</span>
              </div>
            </div>

            <div className="project-content">

              <span className="project-status">
                {project.status}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                VIEW GITHUB REPOSITORY ↗
              </a>

            </div>

            <div className="project-card-bottom">
              <span>VISHAL MAHOR</span>
              <span>2026</span>
            </div>

          </article>
        ))}

      </div>

      <div className="projects-footer">
        <span>IDEAS INTO REALITY.</span>
        <span>MORE PROJECTS COMING SOON.</span>
      </div>

    </section>
  );
}

export default Projects;
