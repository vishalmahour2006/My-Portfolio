
const skillCategories = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Developing server-side applications and APIs.",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    number: "03",
    title: "Database",
    description: "Working with databases and data management.",
    skills: ["MongoDB", "MongoDB Atlas"],
  },
  {
    number: "04",
    title: "Development Tools",
    description: "Tools and platforms for efficient development.",
    skills: ["Git", "GitHub", "VS Code", "Vite"],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">

      <div className="section-top">
        <span>02 — MY EXPERTISE</span>
        <span>TOOLS & TECHNOLOGIES</span>
      </div>

      <div className="skills-heading">
        <h2>
          The tools
          <br />
          behind my <span>work.</span>
        </h2>

        <p>
          A collection of technologies and tools I use
          to transform ideas into functional digital
          experiences.
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.number}>

            <span className="skill-number">
              {category.number}
            </span>

            <h3>{category.title}</h3>

            <p>{category.description}</p>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

          </div>
        ))}
      </div>

      <div className="skills-bottom">
        <span>ALWAYS LEARNING.</span>
        <span>ALWAYS BUILDING.</span>
        <span>ALWAYS EXPLORING.</span>
      </div>

    </section>
  );
}

export default Skills;
