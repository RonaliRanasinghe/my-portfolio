
import { GraduationCap } from "lucide-react";

function Education() {
  return (
    <section className="education section" id="education">
      <div className="section-heading">
        <p className="section-subtitle">MY ACADEMIC BACKGROUND</p>
        <h2>
          My <span>Education</span>
        </h2>
        <p className="section-description">
          My academic journey and qualifications.
        </p>
      </div>

      <div className="education-card">
        <div className="education-icon">
          <GraduationCap size={32} />
        </div>

        <div className="education-content">
          <span className="education-status">
            UNDERGRADUATE
          </span>

          <h3>
            Bachelor of Science Honours in Computer Science
            and Technology
          </h3>

          <h4>Uva Wellassa University of Sri Lanka</h4>

          <p className="education-department">
            Department of Computer Science and Informatics
          </p>

          <p className="education-description">
            Currently pursuing an undergraduate honours
            degree with an interest in software engineering
            and cybersecurity.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Education;
