import { motion } from "framer-motion";
import {
  ArrowRight,
  FileText,
  Mail,
  Download,
  Code,
  ExternalLink,
  Link,
} from "lucide-react";

// Inline SVG icons for brands not in lucide-react
const GithubIcon = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedinIcon = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
import "./Hero.css";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

const quickLinks = [
  {
    label: "Resume",
    href: "/Dasari_Neelachalam_Resume.pdf",
    icon: <FileText size={14} />,
    highlight: true,
    target: "_blank",
  },
  {
    label: "GitHub",
    href: "https://github.com/Neelachalamdasari",
    icon: <GithubIcon size={14} />,
    target: "_blank",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/neelachalam-dasari-244963354/",
    icon: <LinkedinIcon size={14} />,
    target: "_blank",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Neelachalamdasari/",
    icon: <Code size={14} />,
    target: "_blank",
  },
];

export default function Hero() {
  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="hero" className="hero section">
      {/* Animated background shapes */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__shape hero__shape--1" />
        <div className="hero__shape hero__shape--2" />
        <div className="hero__shape hero__shape--3" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        {/* Left — Text content */}
        <div className="hero__content">
          {/* Badge */}
          <motion.div
            className="hero__badge"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <span className="hero__badge-dot" />
            Available for Internships & Opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            className="hero__name"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            Dasari
            <br />
            <span className="hero__name-accent">Neelachalam</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            className="hero__title"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            Full Stack Developer
            <span className="hero__title-sep">·</span>
            Java
            <span className="hero__title-sep">·</span>
            React
            <span className="hero__title-sep">·</span>
            Node.js
          </motion.p>

          {/* Description */}
          <motion.p
            className="hero__description"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            B.Tech CST student at IIEST Shibpur building full-stack web applications,
            solving algorithmic problems, and crafting software that delivers
            real impact. I write clean code and ship products people love.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="hero__ctas"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            <a
              href="/Dasari_Neelachalam_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-resume hero__btn-resume"
              aria-label="View Resume"
            >
              <Download size={16} strokeWidth={2.5} />
              View Resume
            </a>
            <button
              className="btn btn-primary"
              onClick={() => handleScroll("#projects")}
            >
              View Projects
              <ArrowRight size={16} strokeWidth={2} />
            </button>
            <button
              className="btn btn-outline"
              onClick={() => handleScroll("#contact")}
            >
              <Mail size={15} strokeWidth={2} />
              Contact Me
            </button>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="hero__quick-links"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
          >
            <span className="hero__quick-links-label">Quick Links</span>
            <div className="hero__quick-links-list">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.target}
                  rel="noopener noreferrer"
                  className={`hero__quick-link ${link.highlight ? "hero__quick-link--highlight" : ""}`}
                  aria-label={link.label}
                >
                  {link.icon}
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right — Profile card */}
        <motion.div
          className="hero__profile-area"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="hero__profile-card">
            {/* Avatar */}
            <div className="hero__avatar">
              <span className="hero__avatar-initials">DN</span>
              <div className="hero__avatar-ring" />
            </div>

            {/* Profile info */}
            <div className="hero__profile-info">
              <p className="hero__profile-name">Dasari Neelachalam</p>
              <p className="hero__profile-role">Full Stack Developer</p>
              <div className="hero__profile-tags">
                <span>Java</span>
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
              </div>
            </div>

            {/* Stats */}
            <div className="hero__stats">
              <div className="hero__stat">
                <span className="hero__stat-value">3+</span>
                <span className="hero__stat-label">Projects</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <span className="hero__stat-value">2nd</span>
                <span className="hero__stat-label">Year B.Tech</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <span className="hero__stat-value">5+</span>
                <span className="hero__stat-label">Technologies</span>
              </div>
            </div>

            {/* Links on card */}
            <div className="hero__profile-links">
              <a
                href="https://github.com/Neelachalamdasari"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__profile-link"
                aria-label="GitHub"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/neelachalam-dasari-244963354/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__profile-link"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href="/Dasari_Neelachalam_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__profile-link hero__profile-link--resume"
                aria-label="View Resume"
              >
                <FileText size={16} />
                <span>Resume</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </div>

          {/* Floating accent badges */}
          <motion.div
            className="hero__float hero__float--1"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span>⚡ Full Stack</span>
          </motion.div>
          <motion.div
            className="hero__float hero__float--2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <span>🏛️ IIEST Shibpur</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          className="hero__scroll-dot"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}