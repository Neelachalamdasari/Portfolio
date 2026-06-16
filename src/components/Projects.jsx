import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, FolderGit2, Calculator, ExternalLink, Layers } from "lucide-react";

// Inline GitHub SVG icon
const GithubIcon = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);
import "./Projects.css";

const projects = [
  {
    id: "clubmatrix",
    title: "ClubMatrix",
    icon: <Users size={28} strokeWidth={1.5} />,
    color: "#2563EB",
    accentColor: "#38BDF8",
    description:
      "Collaborative ecosystem for student organizations featuring role-based access control, real-time communication, announcements, assignment management, notifications, and secure resource sharing.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    demo: "https://club-matrix.vercel.app/",
    github: "https://github.com/Neelachalamdasari/ClubMatrix",
    featured: true,
    status: "Live",
  },
  {
    id: "codevault",
    title: "CodeVault",
    icon: <FolderGit2 size={28} strokeWidth={1.5} />,
    color: "#7C3AED",
    accentColor: "#A78BFA",
    description:
      "Repository management platform with custom version control concepts, secure authentication, cloud-backed storage, and repository organization features.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    demo: null,
    github: "https://github.com/Neelachalamdasari/Code-Vault",
    featured: false,
    status: "GitHub",
  },
  {
    id: "emicalculator",
    title: "EMI Calculator",
    icon: <Calculator size={28} strokeWidth={1.5} />,
    color: "#059669",
    accentColor: "#34D399",
    description:
      "Financial utility tool that calculates EMI, total repayment amount, and interest instantly. Clean fintech-inspired interface with responsive design.",
    tech: ["React", "JavaScript", "CSS"],
    demo: "https://emi-calculator-three-pi.vercel.app/",
    github: "https://github.com/Neelachalamdasari/Emi_Calculator",
    featured: false,
    status: "Live",
  },
];

const techColors = {
  "React": "#61DAFB",
  "Node.js": "#339933",
  "Express.js": "#68A063",
  "MongoDB": "#47A248",
  "Socket.IO": "#010101",
  "JavaScript": "#F7DF1E",
  "CSS": "#1572B6",
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="projects section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">
            <Layers size={12} />
            Work
          </div>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            Production-grade applications built with modern tech stacks.
          </p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className={`project-card ${project.featured ? "project-card--featured" : ""}`}
              style={{
                "--project-color": project.color,
                "--project-accent": project.accentColor,
              }}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12, ease: "easeOut" }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              {/* Glow */}
              <div className="project-card__glow" aria-hidden="true" />

              {/* Header */}
              <div className="project-card__header">
                <div className="project-card__icon">
                  {project.icon}
                </div>
                <div className="project-card__meta">
                  <h3 className="project-card__title">{project.title}</h3>
                  <span className={`project-card__status project-card__status--${project.status.toLowerCase()}`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="project-card__description">{project.description}</p>

              {/* Tech badges */}
              <div className="project-card__tech">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="project-card__tech-badge"
                    style={{
                      "--badge-color": techColors[t] || "#94A3B8",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="project-card__actions">
                {project.demo && project.demo !== "https://your-demo-link.com" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__btn project-card__btn--demo"
                    aria-label={`View ${project.title} demo`}
                  >
                    <ExternalLink size={14} strokeWidth={2} />
                    Live Demo
                  </a>
                )}
                {project.github && project.github !== "https://github.com/your-repo" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__btn project-card__btn--github"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <GithubIcon size={14} />
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}