
import { Mail, Send } from "lucide-react";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="section-heading">
        <p className="section-subtitle">GET IN TOUCH</p>
        <h2>
          Let's <span>Connect</span>
        </h2>
        <p className="section-description">
          I'm open to internship opportunities, collaborations,
          and interesting projects.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's talk about opportunities</h3>

          <p>
            Feel free to contact me if you would like to
            discuss software development, cybersecurity,
            or potential opportunities.
          </p>

          <a
            href="mailto:ronaliranasinghe@gmail.com"
            className="contact-item"
          >
            <Mail size={22} />
            <div>
              <h4>Email</h4>
              <span>ronaliranasinghe@gmail.com</span>
            </div>
          </a>

          
<div className="contact-socials">
  <a
    href="https://github.com/RonaliRanasinghe"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    title="GitHub"
  >
    GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/ronali-ranasinghe-1087552bb"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    title="LinkedIn"
  >
    LinkedIn
  </a>
</div>

        </div>

        <div className="contact-message">
          <h3>Have a project in mind?</h3>
          <p>
            Send me an email and let's start a conversation.
          </p>

        
<a
  href="https://wa.me/94715773590?text=Hello%20Ronali!%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
  className="btn btn-outline"
  target="_blank"
  rel="noreferrer"
>
  Contact Me
</a>

        </div>
      </div>
    </section>
  );
}

export default Contact;
