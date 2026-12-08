
import { Code2, ShieldCheck, GraduationCap } from "lucide-react";

function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading">
        <p className="section-subtitle">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
        <p className="section-description">
          A little introduction about who I am and what I do.
        </p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>Building My Journey in Technology</h3>

          <p>
           I'm a Computer Science and Technology undergraduate 
           passionate about software engineering, full-stack development, 
           and continuous learning. I enjoy exploring new technologies and 
           building applications that solve real-world problems.
          My current focus is strengthening my full-stack development skills while 
          expanding my knowledge of cybersecurity and secure software development.
          I believe in learning through practical 
          experience, embracing new challenges, and continuously improving my technical skills to grow as a software engineer.
          </p>

          <p>
            My current focus is strengthening my software
            engineering skills while exploring cybersecurity
            and secure software development.
          </p>

          <p>
            I believe in learning through practical experience,
            taking on new challenges, and continuously improving
            my technical knowledge.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <Code2 size={30} />
            <h4>Software Development</h4>
            <p>
              Interested in building useful applications
              and improving my programming skills.
            </p>
          </div>

          <div className="about-card">
            <ShieldCheck size={30} />
            <h4>Cybersecurity</h4>
            <p>
              Exploring cybersecurity concepts and
              learning how to develop secure applications.
            </p>
          </div>

          <div className="about-card">
            <GraduationCap size={30} />
            <h4>Continuous Learning</h4>
            <p>
              Always exploring new technologies and
              improving my technical knowledge.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
