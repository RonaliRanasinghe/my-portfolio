
import {
  Code2,
  Monitor,
  Database,
  Wrench,
  ShieldCheck,
  Terminal
} from "lucide-react";

function Skills() {
  const skillGroups = [
    {
      icon: <Code2 size={28} />,
      title: "Programming Languages",
      skills: ["Java","Python","JavaScript", "HTML", "CSS"]
    },
    {
      icon: <Monitor size={28} />,
      title: "Frontend Development",
      skills: ["React", "Vite", "Responsive Design"]
    },
    {
      icon: <Terminal size={28} />,
      title: "Backend Development",
      skills: ["Spring Boot", "REST APIs", "PHP"]
    },
    {
      icon: <Database size={28} />,
      title: "Databases",
      skills: ["PostgreSQL", "SQL"]
    },
    {
      icon: <Wrench size={28} />,
      title: "Development Tools",
      skills: ["Git", "GitHub", "VS Code", "Maven"]
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Cybersecurity",
      skills: [
        "Security Fundamentals",
        "Linux Fundamentals",
        "Secure Software Development"
      ],
      learning: true
    }
  ];

  return (
    <section className="skills section" id="skills">
      <div className="section-heading">
        <p className="section-subtitle">MY TECHNICAL EXPERTISE</p>
        <h2>My <span>Skills</span></h2>
        <p className="section-description">
          Technologies and tools I use and continuously learn.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">
              {group.icon}
            </div>

            <h3>{group.title}</h3>

            {group.learning && (
              <span className="learning-label">
                Currently Learning
              </span>
            )}

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
