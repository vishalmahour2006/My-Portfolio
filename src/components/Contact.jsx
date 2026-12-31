function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-top">
        <span>05 — GET IN TOUCH</span>
        <span>LET'S CONNECT</span>
      </div>

      <div className="contact-content">
        <span className="contact-label">HAVE A PROJECT IN MIND?</span>

        <h2>
          Let's make
          <br />
          <span>something great.</span>
        </h2>

        <p>
          I'm always interested in learning, collaborating
          and exploring new opportunities in technology.
          Feel free to get in touch.
        </p>

        <a
          href="mailto:vishalmahour3878@gmail.com"
          className="contact-email"
        >
          SAY HELLO ↗
        </a>
      </div>

      <div className="contact-links">
        <a
          href="https://github.com/vishalmahour2006"
          target="_blank"
          rel="noopener noreferrer"
        >
          GITHUB ↗
        </a>

        <a
          href="https://www.linkedin.com/in/vishal-mahor-1763b3385/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LINKEDIN ↗
        </a>
      </div>

      <div className="contact-footer">
        <span>BASED IN INDIA</span>
        <span>OPEN TO LEARNING & COLLABORATION</span>
      </div>
    </section>
  );
}

export default Contact;