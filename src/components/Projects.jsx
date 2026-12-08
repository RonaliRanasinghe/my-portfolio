
import {
  ShieldCheck,
  PawPrint,
  Microscope,
  ClipboardList,
} from "lucide-react";

const projects = [
  {
    number: "PROJECT 01",
    icon: ShieldCheck,
    category: "FULL-STACK DEVELOPMENT",
    title: "RedShan Flora",
    subtitle: "3D Artificial Flower Customization E-Platform",
    status: "University Group Project",
    description:
      "A web-based e-commerce platform for artificial flower customization, supporting product management and business operations.",
    contributions: [
      "Admin dashboard development",
      "Employee and manager management",
      "User role and access control",
      "Stock monitoring and inventory control",
      "Customer monitoring and notifications",
      "Sales and business reports",
      "Order monitoring",
      "Database development contributions",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "Postman",
    ],
  },
 
{
  number: "PROJECT 02",
  icon: PawPrint,
  category: "FULL-STACK WEB DEVELOPMENT",
  title: "VetiPlus",
  subtitle: "Smart Digital Pet Care Platform",
  status: "Rebuilt Independently",
  description:
    "A comprehensive digital pet care platform independently rebuilt from end to end, bringing together veterinary services, appointment booking, pet medical records, grooming, online payments, community features, and more.",
  contributions: [
    "Independently rebuilt the complete application",
    "Developed the frontend interface",
    "Implemented backend functionality and business logic",
    "Developed appointment booking management",
    "Implemented pet medical record management",
    "Developed grooming service functionality",
    "Integrated online payment functionality",
    "Implemented community and other platform features",
    "Designed and integrated the database",
  ],
  technologies: [
  "React.js",
  "JavaScript",
  "PHP",
  "MySQL",
  "REST API",
  "Axios",
  "Postman",
],
},

  {
    number: "PROJECT 03",
    icon: Microscope,
    category: "CYBERSECURITY RESEARCH",
    title: "Rust Dependency Risk Prioritization",
    subtitle: "Explainable Vulnerability Analysis Using Dependency Graphs",
    status: "Research in Progress",
    description:
      "Researching an explainable approach to prioritizing vulnerable dependencies in Rust projects by combining dependency graph analysis, static analysis, and dynamic execution evidence.",
    contributions: [
      "Studying dependency graph analysis",
      "Investigating vulnerable-function mapping",
      "Exploring static reachability analysis",
      "Investigating dynamic execution evidence",
      "Designing an explainable risk-ranking approach",
      "Planning evaluation using Rust project datasets",
    ],
    technologies: [
      "Rust",
      "Cargo",
      "Dependency Graphs",
      "Static Analysis",
      "Dynamic Analysis",
      "OSV",
    ],
  },
  {
    number: "PROJECT 04",
    icon: ClipboardList,
    category: "FULL-STACK DEVELOPMENT",
    title: "Secure Task Management System",
    subtitle: "Task and User Management Web Application",
    status: "In Development",
    description:
      "A personal full-stack application being developed to manage tasks and user accounts, with a focus on secure backend development.",
    contributions: [
      "Developing the React frontend",
      "Building REST APIs with Spring Boot",
      "Configuring PostgreSQL database integration",
      "Implementing user registration",
      "Working on authentication and security features",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "Spring Security",
      "JWT",
    ],
  },
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <p className="section-subtitle">MY WORK</p>
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p className="section-description">
          Academic, personal, and research projects
          showcasing my software development journey.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => {
          const ProjectIcon = project.icon;

          return (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <div className="project-icon">
                  <ProjectIcon size={30} />
                </div>

                <span className="project-status completed">
                  {project.status}
                </span>
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-subtitle">
                {project.subtitle}
              </p>

              <p className="project-description">
                {project.description}
              </p>

              <h4 className="contribution-heading">
                My Contributions
              </h4>

              <ul className="contribution-list">
                {project.contributions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h4 className="contribution-heading">
                Technologies & Tools
              </h4>

              <div className="project-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>{project.number}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
