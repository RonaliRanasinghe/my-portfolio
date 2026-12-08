
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            Ronali<span>.</span>
          </a>

          <p>Aspiring Software Engineer</p>
          <p className="footer-note">
            Interested in Cybersecurity & Secure Software Development.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h4>Connect With Me</h4>

          <a
            href="https://github.com/RonaliRanasinghe"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/ronali-ranasinghe-1087552bb"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Ronali Ranasinghe.
          All rights reserved.
        </p>
        <p>Built with React.js</p>
      </div>
    </footer>
  );
}

export default Footer;
