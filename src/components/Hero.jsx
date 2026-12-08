
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import profileImage from "../assets/profile.png";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* Left Side - Introduction */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="hero-greeting">HELLO, I'M</p>

        <h1>
          Ronali <span>Ranasinghe</span>
        </h1>

        <h2>Aspiring Software Engineer</h2>

        <p className="hero-description">
         

Interested in Full-Stack Development, Cybersecurity, and Secure Software Development.
 Passionate about building user-friendly applications, exploring new technologies, and solving 
 real-world problems through innovative software solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View My Projects <ArrowDown size={18} />
          </a>

          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/RonaliRanasinghe"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/ronali-ranasinghe-1087552bb"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </motion.div>

      {/* Right Side - Profile Image and Code Card */}
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-image">
          <div className="hero-image-wrapper">
            <img
              src={profileImage}
              alt="Ronali Ranasinghe - Aspiring Software Engineer"
            />
          </div>
        </div>

        <div className="hero-circle">
          <div className="code-card">
            <span className="code-dot"></span>
            <span className="code-dot"></span>
            <span className="code-dot"></span>

            <pre>
{`const developer = {
  name: "Ronali",
  role: "Software Engineer",
  interests: [
    "Development",
    "Cybersecurity"
  ],
  mindset: "Always Learning"
};`}
            </pre>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
