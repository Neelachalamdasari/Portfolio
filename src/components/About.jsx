import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Layers, Lightbulb } from "lucide-react";
import "./About.css";

const highlights = [
  {
    icon: <GraduationCap size={20} />,
    label: "Education",
    value: "B.Tech CST",
    sub: "IIEST Shibpur",
  },
  {
    icon: <MapPin size={20} />,
    label: "Location",
    value: "West Bengal",
    sub: "India",
  },
  {
    icon: <Layers size={20} />,
    label: "Focus",
    value: "Full Stack",
    sub: "Web Development",
  },
  {
    icon: <Lightbulb size={20} />,
    label: "Interests",
    value: "DSA + Systems",
    sub: "Problem Solving",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">
            <GraduationCap size={12} />
            About Me
          </div>
          <h2 className="section-title">
            Building with <span>purpose</span>
          </h2>
        </motion.div>

        <div className="about__inner">
          {/* Text side */}
          <motion.div
            className="about__text-side"
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="about__card">
              <p className="about__para">
                I am a second-year B.Tech student in Computer Science and Technology
                at <strong>IIEST Shibpur</strong>. I enjoy building full-stack web
                applications, solving algorithmic problems, and creating practical
                software solutions that improve user experiences.
              </p>
              <p className="about__para">
                My approach to engineering is product-first — I think about the user
                experience before writing a single line of code. Whether it&apos;s a
                real-time collaboration platform or a financial tool, I focus on
                building software that is both functionally solid and delightful to use.
              </p>
              <p className="about__para">
                When I&apos;m not building, I&apos;m sharpening my algorithmic thinking
                on competitive coding platforms like LeetCode, Codeforces, and CodeChef.
              </p>
            </div>
          </motion.div>

          {/* Highlights grid */}
          <div className="about__highlights">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                className="about__highlight-card"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="about__highlight-icon">{h.icon}</div>
                <div className="about__highlight-label">{h.label}</div>
                <div className="about__highlight-value">{h.value}</div>
                <div className="about__highlight-sub">{h.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}