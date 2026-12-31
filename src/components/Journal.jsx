
const journalEntries = [
  {
    number: "01",
    category: "LEARNING",
    date: "DECEMBER 2026",
    title: "My Journey Into Full Stack Development",
    description:
      "Exploring frontend development, learning React and understanding how frontend and backend technologies work together.",
    readTime: "5 MIN READ",
  },
  {
    number: "02",
    category: "TECHNOLOGY",
    date: "DECEMBER 2026",
    title: "Understanding React Components",
    description:
      "Learning how reusable components, props and state help build structured and maintainable user interfaces.",
    readTime: "4 MIN READ",
  },
  {
    number: "03",
    category: "EXPERIENCE",
    date: "DECEMBER 2026",
    title: "Building My Developer Portfolio",
    description:
      "Documenting the process of creating my personal portfolio using React, CSS and modern frontend tools.",
    readTime: "6 MIN READ",
  },
];

function Journal() {
  return (
    <section className="journal-section" id="journal">

      <div className="section-top">
        <span>04 — JOURNAL</span>
        <span>THOUGHTS & DISCOVERIES</span>
      </div>

      <div className="journal-heading">
        <h2>
          Notes &
          <br />
          <span>thoughts.</span>
        </h2>

        <p>
          A space for documenting my learning journey,
          technical discoveries and experiences
          along the way.
        </p>
      </div>

      <div className="journal-list">

        {journalEntries.map((entry) => (
          <article className="journal-card" key={entry.number}>

            <div className="journal-card-number">
              {entry.number}
            </div>

            <div className="journal-card-content">

              <div className="journal-meta">
                <span>{entry.category}</span>
                <span>{entry.date}</span>
              </div>

              <h3>{entry.title}</h3>

              <p>{entry.description}</p>

              <span className="journal-read-time">
                {entry.readTime}
              </span>

            </div>

            <div className="journal-arrow">
              ↗
            </div>

          </article>
        ))}

      </div>

      <div className="journal-footer">
        <span>ALWAYS LEARNING.</span>
        <span>ALWAYS BUILDING.</span>
      </div>

    </section>
  );
}

export default Journal;
