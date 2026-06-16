import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap } from "lucide-react";
import "./Skills.css";

// Using simple text-based skill cards with SVG brand icons via devicons CDN
const skillCategories = [
  {
    category: "Programming Languages",
    color: "#F59E0B",
    skills: [
      { name: "Java", icon: "java", color: "#ED8B00" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "Python", icon: "python", color: "#3776AB" },
    ],
  },
  {
    category: "Frontend",
    color: "#06B6D4",
    skills: [
      { name: "HTML5", icon: "html5", color: "#E34F26" },
      { name: "CSS3", icon: "css3", color: "#1572B6" },
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "Bootstrap", icon: "bootstrap", color: "#7952B3" },
    ],
  },
  {
    category: "Backend",
    color: "#10B981",
    skills: [
      { name: "Node.js", icon: "nodejs", color: "#339933" },
      { name: "Express.js", icon: "express", color: "#ffffff" },
      { name: "REST API", icon: "rest", color: "#4ADE80" },
      { name: "Socket.IO", icon: "socketio", color: "#010101" },
    ],
  },
  {
    category: "Database",
    color: "#8B5CF6",
    skills: [
      { name: "MongoDB", icon: "mongodb", color: "#47A248" },
      { name: "SQL", icon: "mysql", color: "#4479A1" },
    ],
  },
  {
    category: "Tools & Platforms",
    color: "#EC4899",
    skills: [
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "GitHub", icon: "github", color: "#ffffff" },
      { name: "Postman", icon: "postman", color: "#FF6C37" },
      { name: "VS Code", icon: "vscode", color: "#007ACC" },
      { name: "MongoDB Atlas", icon: "mongodbatlas", color: "#47A248" },
    ],
  },
];

// Icon URLs using devicons SVG
const iconUrl = (icon) => {
  const map = {
    java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    javascript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    html5: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    css3: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    react: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    express: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    rest: null,
    socketio: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg",
    mongodb: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    mysql: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    github: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    postman: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    vscode: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    mongodbatlas: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-plain-wordmark.svg",
  };
  return map[icon] || null;
};

function SkillCard({ skill, index, isInView }) {
  const url = iconUrl(skill.icon);

  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      whileHover={{
        y: -6,
        scale: 1.04,
        transition: { duration: 0.2 },
      }}
      style={{ "--skill-color": skill.color }}
    >
      <div className="skill-card__icon-wrap">
        {url ? (
          <img
            src={url}
            alt={skill.name}
            className="skill-card__img"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
        ) : null}
        <span
          className="skill-card__fallback"
          style={{ display: url ? "none" : "flex" }}
        >
          {skill.name.slice(0, 2)}
        </span>
      </div>
      <span className="skill-card__name">{skill.name}</span>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="skills" className="skills section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">
            <Zap size={12} />
            Technical Skills
          </div>
          <h2 className="section-title">
            My <span>Tech Stack</span>
          </h2>
          <p className="section-subtitle">
            Technologies I use to bring ideas from concept to production.
          </p>
        </motion.div>

        <div className="skills__categories">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.category}
              className="skills__category"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
            >
              <div
                className="skills__category-header"
                style={{ "--cat-color": cat.color }}
              >
                <div
                  className="skills__category-dot"
                  style={{ background: cat.color }}
                />
                <span className="skills__category-name">{cat.category}</span>
              </div>
              <div className="skills__grid">
                {cat.skills.map((skill, si) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    index={ci * 4 + si}
                    isInView={isInView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}