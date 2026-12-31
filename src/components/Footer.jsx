function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h3>VM<span>.</span></h3>
          <p>Designed & developed by Vishal Mahor.</p>
        </div>

        <div className="footer-navigation">
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#work">WORK</a>
          <a href="#journal">JOURNAL</a>
          <a href="#contact">CONTACT</a>
        </div>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>
      </div>

      <div className="footer-bottom">
        <span>© 2026 VISHAL MAHOR</span>
        <span>BUILT WITH REACT & CSS</span>
      </div>
    </footer>
  );
}

export default Footer;