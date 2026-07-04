import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mayank Tiwari — Full-Stack Developer & AWS Cloud Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Mayank Tiwari, full-stack developer specializing in Spring Boot, React, MySQL and AWS cloud solutions.",
      },
      {
        property: "og:title",
        content: "Mayank Tiwari — Full-Stack Developer & AWS Cloud Engineer",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Mayank Tiwari, full-stack developer specializing in Spring Boot, React, MySQL and AWS cloud solutions.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: Portfolio,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#a855f7]/40 bg-[#a855f7]/10 px-3 py-1 text-xs font-medium text-[#e9d5ff]">
      {children}
    </span>
  );
}

const SKILLS = [
  { title: "Frontend", items: ["React Js", "HTML", "CSS", "JavaScript"] },
  {
    title: "Backend",
    items: ["Spring Boot", "MySQL", "MongoDB", "REST API", "Spring MVC", "Hibernate", "Redis"],
  },
  {
    title: "Machine Learning",
    items: ["Numpy", "Pandas", "Tensorflow", "Matplotlib", "PyTorch", "Scikit-Learn"],
  },
  {
    title: "Others",
    items: ["Git", "GitHub", "Docker", "VS Code", "Postman", "AWS", "Vercel", "Render"],
  },
];

type Category = "Web Apps" | "Machine Learning";
type Project = {
  title: string;
  category: Category;
  tech: string[];
  desc: string;
  image: string;
  date: string;
  codeUrl: string;
};

const PROJECTS: Project[] = [
  {
    title: "AlertSphere",
    category: "Web Apps",
    tech: [
      "React",
      "Spring Boot",
      "MySQL",
      "AWS S3",
      "Gemini AI",
      "Twilio",
      "WebSockets",
      "Google Maps API",
    ],
    desc: "A comprehensive, full-stack emergency reporting platform. It utilizes a custom Google Gemini AI pipeline to instantly analyze and verify reports, eliminating manual spam review. Features real-time updates and live location tracking via Spring WebSockets and Google Maps API, plus automated WhatsApp dispatch via Twilio.",
    image: "/story-community.jpg",
    date: "Jan 2026 - April 2026",
    codeUrl: "https://github.com/Mayanktiwari2103/AlertSphere-Backend",
  },
  {
    title: "MediQueue: Smart Healthcare System",
    category: "Web Apps",
    tech: ["Spring Boot", "React", "MySQL", "Redis", "Docker", "AWS SES", "Twilio"],
    desc: "A full-stack healthcare platform for appointment scheduling and real-time queue management. Engineered a conflict-free booking system to prevent double-booking. Automated queue progression using Redis-backed scheduled tasks and integrated real-time WhatsApp and email notifications.",
    image: "/mediqueue.jpg",
    date: "April 2026 - June 2026",
    codeUrl: "https://github.com/Mayanktiwari2103/Mediqueue",
  },
  {
    title: "Real-Time Driver Drowsiness Detection",
    category: "Machine Learning",
    tech: [
      "Python",
      "OpenCV",
      "Machine Learning",
      "SVM",
      "Random Forest",
      "Logistic Regression",
      "Pushbullet API",
    ],
    desc: "Achieved 93.2% accuracy and a 0.91 F1-score on 5,000+ preprocessed images. Engineered HOG and Haar-based features to boost SVM performance by 15%. Implemented temporal logic to trigger alerts for closed eyes or yawning >2s, integrating Pushbullet API for instant smartphone notifications.",
    image: "/driver_drowsy.jpeg",
    date: "Mar 2024 - May 2025",
    codeUrl: "https://github.com/Mayanktiwari2103/ML-Project",
  },
  {
    title: "AI Ghost Workload Detection",
    category: "Machine Learning",
    tech: [
      "Cloud Computing",
      "Python",
      "Streamlit",
      "XGBoost",
      "Docker",
      "Kubernetes",
      "Containerization",
    ],
    desc: "Designed an AI-based ghost workload detection system using VM performance metrics as a binary classification problem. Implemented XGBoost for high recall and low latency. Built a containerized mitigation framework (Docker + Kubernetes) with a Streamlit dashboard, reducing cloud energy consumption by 2%.",
    image: "/ghost_workload.jpeg",
    date: "Aug 2025 - Nov 2025",
    codeUrl: "https://github.com/",
  },
];

function Portfolio() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [active, setActive] = useState<Project | null>(null);
  const filtered = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "#11111b" }}>
      {/* Ambient glow */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-[500px] w-[500px] rounded-full bg-[#a855f7]/20 blur-[140px]" />
        <div className="absolute top-[60%] -right-20 h-[400px] w-[400px] rounded-full bg-fuchsia-700/15 blur-[120px]" />
      </div>

      {/* NAV */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full px-6 py-3 glass">
          <a href="#about" className="font-display text-lg font-bold tracking-tight">
            Mayank<span className="text-accent">.</span>
          </a>
          <nav className="hidden gap-8 text-sm text-[#cbd5e1] md:flex">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-[#a855f7]">
                {n.label}
              </a>
            ))}
          </nav>
          <motion.a
            whileHover={{ y: -2, boxShadow: "0 0 24px rgba(168,85,247,0.55)" }}
            whileTap={{ scale: 0.97 }}
            href="https://github.com/Mayanktiwari2103"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-2 border-[#a855f7] px-4 py-1.5 text-sm font-medium text-[#a855f7] transition-colors hover:bg-[#a855f7] hover:text-white"
          >
            Github Profile
          </motion.a>
        </div>
      </motion.header>

      {/* ABOUT */}
      <section
        id="about"
        className="relative flex min-h-screen items-center justify-center px-6 pt-24"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 text-sm uppercase tracking-[0.3em] text-[#a855f7]"
          >
            Welcome
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-display text-5xl font-bold leading-tight md:text-7xl"
          >
            Hi, I'm <span className="text-accent">Mayank Tiwari</span>
          </motion.h1>
          <motion.h2
            variants={fadeUp}
            className="mt-5 text-xl font-medium text-[#cbd5e1] md:text-2xl"
          >
            Full-Stack Developer & AWS Cloud Engineer
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#cbd5e1] md:text-lg"
          >
            I am a software engineer specializing in full-stack web development, database
            management, and scalable cloud solutions. As an AWS-certified professional, I bridge the
            gap between robust backend architecture and dynamic user interfaces using Spring Boot,
            React, and MySQL. I am passionate about streamlining workflows with Git and building
            efficient, cloud-native applications. Let's connect and innovate together!
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10">
            <motion.a
              whileHover={{ y: -3, boxShadow: "0 0 36px rgba(168,85,247,0.6)" }}
              whileTap={{ scale: 0.97 }}
              href="/Mayank SDE_RESUME.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border-2 border-[#a855f7] bg-transparent px-8 py-3 font-medium text-[#a855f7] transition-colors duration-300 hover:bg-[#a855f7] hover:text-white"
            >
              View Resume
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* SKILLS */}
      <Section
        id="skills"
        title="Skills"
        subtitle="Here are some of my skills on which I have been working on for the past 2 years."
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {SKILLS.map((cat) => (
            <motion.div
              key={cat.title}
              variants={fadeUp}
              whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(168,85,247,0.25)" }}
              className="rounded-2xl border-2 border-[#a855f7]/40 bg-[#181826]/70 p-7 backdrop-blur-md"
            >
              <h3 className="mb-5 text-center font-display text-2xl font-semibold">{cat.title}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {cat.items.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* PROJECTS */}
      <Section
        id="projects"
        title="Projects"
        subtitle="I've worked on a wide range of projects, including web apps and machine learning. Here are some examples of my work."
      >
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {(["All", "Web Apps", "Machine Learning"] as const).map((f) => (
            <motion.button
              key={f}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? "border-2 border-[#a855f7] bg-[#a855f7] text-white glow-accent"
                  : "border-2 border-[#a855f7]/40 bg-transparent text-[#cbd5e1] hover:border-[#a855f7] hover:text-white"
              }`}
            >
              {f}
            </motion.button>
          ))}
        </div>

        <motion.div
          key={filter}
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid gap-6 md:grid-cols-2"
        >
          {filtered.map((p) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              whileHover={{ y: -6, boxShadow: "0 20px 50px rgba(168,85,247,0.3)" }}
              onClick={() => setActive(p)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-[#a855f7]/30 bg-[#181826]/70 backdrop-blur-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0f0f1a]">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-3 right-4 rounded-full bg-black/50 px-2 py-1 font-display text-[10px] uppercase tracking-widest text-white/90 backdrop-blur-sm">
                  {p.category}
                </div>
              </div>
              <div className="p-5">
                <div className="mb-3 flex flex-wrap gap-2">
                  {p.tech.slice(0, 4).map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>
                <h3 className="mb-2 font-display text-lg font-bold">{p.title}</h3>
                <p className="line-clamp-3 text-sm leading-relaxed text-[#cbd5e1]">{p.desc}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Section>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-md sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-[#a855f7]/40 bg-[#181826] shadow-[0_30px_80px_rgba(168,85,247,0.35)]"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-[#a855f7] hover:bg-[#a855f7]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0f0f1a]">
                <img src={active.image} alt={active.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-2xl font-bold md:text-3xl">{active.title}</h3>
                <p className="mt-1 text-sm text-[#a855f7]">{active.date}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.tech.map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#cbd5e1] md:text-base">
                  {active.desc}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  {/* Make sure the parent div looks like this */}
                  <div className="mt-6 flex w-full justify-center">
                    <a
                      href={active.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-xl bg-[#a855f7] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#a855f7]/25 transition-all duration-300 hover:bg-[#9333ea] hover:shadow-[#a855f7]/50 hover:-translate-y-1"
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EDUCATION */}
      <Section
        id="education"
        title="Education"
        subtitle="My education has been a journey of self-discovery and growth. My educational details are as follows."
      >
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#a855f7] via-[#a855f7]/40 to-transparent md:left-1/2" />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.2 }}
            className="relative"
          >
            <motion.div variants={fadeUp} className="relative pl-12 md:pl-0">
              <div className="absolute left-2 top-6 h-4 w-4 rounded-full bg-[#a855f7] glow-accent md:left-1/2 md:-translate-x-1/2" />
              <motion.div
                whileHover={{ y: -4, boxShadow: "0 18px 50px rgba(168,85,247,0.3)" }}
                className="rounded-2xl border-2 border-[#a855f7]/50 bg-[#181826]/80 p-7 backdrop-blur-md md:ml-[55%]"
              >
                <div className="mb-1 text-xs uppercase tracking-widest text-[#a855f7]">
                  Aug 2023 - Present
                </div>
                <h3 className="font-display text-2xl font-bold">
                  Amrita Vishwa Vidhyapeetham, Bengaluru
                </h3>
                <p className="mt-1 text-[#cbd5e1]">
                  Bachelor of Technology - BTech, Computer Science and Engineering
                </p>
                <p className="mt-2 inline-block rounded-full bg-[#a855f7]/15 px-3 py-1 text-sm font-medium text-[#e9d5ff]">
                  Grade: 7.8 CGPA
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]">
                  I am currently pursuing a Bachelor's degree in Computer Science and
                  Engineering(AI) at Amrita Vishwa Vidhyapeetham, with a strong passion for Software
                  Development, Full-Stack Web Development, Database Management and Cloud Engineering
                  (AWS). Proficient in Java, Python, React, and MySQL, I have developed innovative
                  projects like AlertSphere, a full-stack emergency reporting platform with Gemini
                  AI automation, and MediQueue, a smart healthcare scheduling and real-time queue
                  management system. With hands-on experience in AWS, Git, and Github, I specialize
                  in designing scalable cloud solutions and streamlining development workflows.
                  Driven by a problem-solving mindset, I am eager to build impactful and efficient
                  technology solutions.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      <footer className="mt-20 flex flex-col items-center justify-center gap-8 border-t border-[#a855f7]/15 py-12">
        {/* 1. Name */}
        <h2 className="text-2xl font-semibold text-[#a855f7]">Mayank Tiwari</h2>

        {/* 2. Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-base font-medium text-[#cbd5e1] sm:gap-10">
          <a href="#about" className="transition-colors hover:text-[#a855f7]">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-[#a855f7]">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-[#a855f7]">
            Projects
          </a>
          <a href="#education" className="transition-colors hover:text-[#a855f7]">
            Education
          </a>
        </nav>

        {/* 3. LinkedIn Icon */}
        <div className="flex justify-center">
          <a
            href="https://www.linkedin.com/in/mayank-tiwari-5750a1322/"
            target="_blank"
            rel="noreferrer"
            className="text-[#cbd5e1] transition-transform transition-colors hover:scale-110 hover:text-[#a855f7]"
            aria-label="LinkedIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.3 }}
        className="mb-12 text-center"
      >
        <motion.h2 variants={fadeUp} className="font-display text-4xl font-bold md:text-5xl">
          {title}
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-3 max-w-2xl text-[#cbd5e1]">
          {subtitle}
        </motion.p>
      </motion.div>
      {children}
    </section>
  );
}
