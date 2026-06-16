import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Trophy } from "lucide-react";
import "./Profiles.css";

const profiles = [
  {
    id: "github",
    name: "GitHub",
    username: "@Neelachalamdasari",
    description: "Open source projects and repositories",
    href: "https://github.com/Neelachalamdasari",
    color: "#f0f6fc",
    bgColor: "#161b22",
    accentColor: "#f0f6fc",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    id: "leetcode",
    name: "LeetCode",
    username: "@Neelachalamdasari",
    description: "Data structures & algorithm practice",
    href: "https://leetcode.com/u/Neelachalamdasari/",
    color: "#FFA116",
    bgColor: "#1a1a1a",
    accentColor: "#FFA116",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    id: "codeforces",
    name: "Codeforces",
    username: "@Neelachalamdasari",
    description: "Competitive programming contests",
    href: "https://codeforces.com/profile/Neelachalamdasari",
    color: "#1F8ACB",
    bgColor: "#0a1929",
    accentColor: "#1F8ACB",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
        <path d="M4.5 7.5A1.5 1.5 0 0 1 6 9v10.5A1.5 1.5 0 0 1 4.5 21h-3A1.5 1.5 0 0 1 0 19.5V9A1.5 1.5 0 0 1 1.5 7.5h3zm9-4.5A1.5 1.5 0 0 1 15 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 19.5v-15A1.5 1.5 0 0 1 10.5 3h3zm9 7.5A1.5 1.5 0 0 1 24 12v7.5A1.5 1.5 0 0 1 22.5 21h-3A1.5 1.5 0 0 1 18 19.5V12a1.5 1.5 0 0 1 1.5-1.5h3z" />
      </svg>
    ),
  },
  {
    id: "codechef",
    name: "CodeChef",
    username: "@neelachalam_1",
    description: "Monthly challenges & long contests",
    href: "https://www.codechef.com/users/neelachalam_1",
    color: "#5B4638",
    bgColor: "#1a120e",
    accentColor: "#C17B4B",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
        <path d="M11.257.004C5.227-.107 0 5.004 0 11.027c0 6.018 4.88 10.905 10.897 10.97 6.017.065 11.067-4.71 11.1-10.727.033-6.017-4.71-11.153-10.74-11.266zm-.41 3.86c1.638-.007 3.12.678 4.182 1.766l-1.245 1.249a3.908 3.908 0 0 0-2.937-1.294c-2.162 0-3.916 1.754-3.916 3.916s1.754 3.916 3.916 3.916a3.908 3.908 0 0 0 2.937-1.294l1.245 1.249A5.623 5.623 0 0 1 10.847 15c-3.097 0-5.61-2.514-5.61-5.61s2.513-5.608 5.61-5.608zm6.58 3.152l1.764.002v1.764h1.764v1.764H19.19v1.764h-1.764v-1.764h-1.764V8.782h1.764V7.016z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    username: "Neelachalam Dasari",
    description: "Professional network & experience",
    href: "https://www.linkedin.com/in/neelachalam-dasari-244963354/",
    color: "#0A66C2",
    bgColor: "#061a2e",
    accentColor: "#0A66C2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Profiles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="profiles" className="profiles section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">
            <Trophy size={12} />
            Online Presence
          </div>
          <h2 className="section-title">
            Coding <span>Profiles</span>
          </h2>
          <p className="section-subtitle">
            Where I practice, compete, and build in public.
          </p>
        </motion.div>

        <div className="profiles__grid">
          {profiles.map((profile, i) => (
            <motion.a
              key={profile.id}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-card"
              style={{
                "--profile-color": profile.accentColor,
              }}
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              aria-label={`Visit ${profile.name} profile`}
            >
              <div className="profile-card__glow" aria-hidden="true" />
              <div className="profile-card__icon-wrap">
                {profile.icon}
              </div>
              <div className="profile-card__content">
                <h3 className="profile-card__name">{profile.name}</h3>
                <p className="profile-card__username">{profile.username}</p>
                <p className="profile-card__desc">{profile.description}</p>
              </div>
              <div className="profile-card__arrow">
                <ExternalLink size={14} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}