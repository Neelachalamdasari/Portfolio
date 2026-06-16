import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, FileText, ArrowUpRight, MessageSquare } from "lucide-react";

// Inline SVG brand icons
const GithubIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedinIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
import "./Contact.css";

const contactItems = [
  {
    id: "email",
    label: "Email",
    value: "neelachalamdasari33@gmail.com",
    href: "mailto:neelachalamdasari33@gmail.com",
    icon: <Mail size={22} strokeWidth={1.5} />,
    color: "#F59E0B",
    description: "Best way to reach me",
    cta: "Send Email",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Neelachalamdasari",
    href: "https://github.com/Neelachalamdasari",
    icon: <GithubIcon size={22} />,
    color: "#f0f6fc",
    description: "See my code & projects",
    cta: "View Profile",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/neelachalam-dasari",
    href: "https://www.linkedin.com/in/neelachalam-dasari-244963354/",
    icon: <LinkedinIcon size={22} />,
    color: "#0A66C2",
    description: "Let's connect professionally",
    cta: "Connect",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="contact" className="contact section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">
            <MessageSquare size={12} />
            Get in Touch
          </div>
          <h2 className="section-title">
            Let&apos;s <span>Connect</span>
          </h2>
          <p className="section-subtitle">
            Open to internships, collaborations, and interesting conversations. 
            Don&apos;t hesitate to reach out.
          </p>
        </motion.div>

        {/* Resume CTA banner */}
        <motion.div
          className="contact__resume-banner"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="contact__resume-banner-left">
            <FileText size={20} strokeWidth={1.5} />
            <div>
              <p className="contact__resume-banner-title">Looking for my Resume?</p>
              <p className="contact__resume-banner-sub">
                Download or view my full resume to see my skills and experience.
              </p>
            </div>
          </div>
          <a
            href="/Dasari_Neelachalam_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-resume contact__resume-cta"
            aria-label="View Resume"
          >
            <FileText size={15} strokeWidth={2.5} />
            View Resume
          </a>
        </motion.div>

        {/* Contact cards */}
        <div className="contact__grid">
          {contactItems.map((item, i) => (
            <motion.a
              key={item.id}
              href={item.href}
              target={item.id !== "email" ? "_blank" : undefined}
              rel={item.id !== "email" ? "noopener noreferrer" : undefined}
              className="contact-card"
              style={{ "--contact-color": item.color }}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              aria-label={`Contact via ${item.label}`}
            >
              <div className="contact-card__glow" aria-hidden="true" />
              <div className="contact-card__header">
                <div className="contact-card__icon">{item.icon}</div>
                <span className="contact-card__label">{item.label}</span>
                <ArrowUpRight size={16} className="contact-card__external" />
              </div>
              <p className="contact-card__value">{item.value}</p>
              <p className="contact-card__desc">{item.description}</p>
              <div className="contact-card__cta">{item.cta} →</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}