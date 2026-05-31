import { useEffect, useRef, useState } from 'react'

// ─── DATA ────────────────────────────────────────────────────────────────────

const skills = [
  { icon: '🤖', name: 'Kotlin' },
  { icon: '📱', name: 'Jetpack Compose' },
  { icon: '⚛️', name: 'React.js' },
  { icon: '🌐', name: 'JavaScript' },
  { icon: '🐍', name: 'Python' },
  { icon: '⚡', name: 'FastAPI' },
  { icon: '🗄️', name: 'MySQL' },
  { icon: '🔗', name: 'Retrofit' },
  { icon: '🔥', name: 'Firebase' },
  { icon: '🏛️', name: 'MVVM' },
  { icon: '🧠', name: 'TensorFlow' },
  { icon: '📊', name: 'Scikit-learn' },
  { icon: '📈', name: 'Pandas & NumPy' },
  { icon: '🎨', name: 'Tailwind CSS' },
  { icon: '🐙', name: 'Git & GitHub' },
  { icon: '🛠️', name: 'Android Studio' },
]

const proficiencies = [
  { name: 'Kotlin & Android SDK', pct: 88 },
  { name: 'Jetpack Compose', pct: 82 },
  { name: 'Architecture (MVVM/MVI)', pct: 80 },
  { name: 'React.js & Frontend', pct: 75 },
  { name: 'Firebase & Backend', pct: 72 },
]

const projects = [
  {
    icon: '📱',
    title: 'TrackHer',
    description:
      'An Android application built with Kotlin and Jetpack Compose using MVVM architecture. Integrated REST APIs via Retrofit, dependency injection with Hilt, and Firebase services for scalability and real-time performance.',
    tags: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Retrofit', 'Hilt', 'Firebase'],
    github: '#',
    playstore: '#',
    featured: true,
  },
  {
    icon: '📚',
    title: 'CampusHub',
    description:
      'A student portal for accessing previous years question papers categorized by year, subject, and semester. Built with React.js and component-based architecture with search, filter, and responsive UI.',
    tags: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    github: '#',
    playstore: null,
  },
  {
  icon: '🐾',
  title: 'Wildlife Image Classification',
  description:
    'Developed an image classification model using ResNet and transfer learning to identify different animal species. Improved model performance using image preprocessing and data augmentation techniques.',
  tags: ['Python', 'TensorFlow', 'ResNet', 'CNN', 'Transfer Learning'],
  github: '#',
  playstore: null,
},
]

const experience = [
  {
    year: '2026',
    period: 'Jan 2026 — Present',
    role: 'Android Developer Intern',
    company: 'Magna Yuma Pvt Ltd',
    desc: 'Developing Android applications using Kotlin and Jetpack Compose in Android Studio. Building end-to-end flows including UI, API integration with Retrofit, and state management with ViewModel.',
    tags: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'ViewModel'],
  },
  {
    year: '2025',
    period: 'May 2025 — Jun 2025',
    role: 'Software Development Intern',
    company: 'Magna Yuma Pvt Ltd',
    desc: 'Built full-stack applications using FastAPI, React, and MySQL — including dashboards and RBAC-based authentication systems. Designed backend services with SQLAlchemy and optimised database queries.',
    tags: ['FastAPI', 'React', 'MySQL', 'SQLAlchemy', 'Git'],
  },
]

const education = [
  {
    year: '2022',
    period: '2022 — 2026',
    degree: 'B.Tech in Computer Science & Engineering',
    institute: 'Amity University, Noida',
    score: 'CGPA: 8.69',
    desc:
      'Relevant coursework includes Data Structures & Algorithms, Database Management Systems, and Object-Oriented Programming.',
  },
  {
    year: '2022',
    period: '2022',
    degree: 'Class XII (CBSE)',
    institute: 'MDS Public School, Udaipur',
    score: '95.60%',
    desc:
      'Completed senior secondary education with a focus on science and mathematics.',
  },
  {
    year: '2020',
    period: '2020',
    degree: 'Class X (CBSE)',
    institute: 'Rockwoods High School, Udaipur',
    score: '94.80%',
    desc:
      'Built a strong academic foundation with consistent academic performance.',
  },
]

// ─── HOOK ────────────────────────────────────────────────────────────────────

function useFadeIn(threshold = 0.12) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setShow(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, show]
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-logo">
          swana<span className="dot">.</span>dev
        </div>

        {/* Desktop links */}
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#stack">Stack</a></li>
          <li><a href="#projects">Work</a></li>
          <li><a href="#experience">Experience</a></li>
          <li>
            <a href="/Resume.pdf" download="Swana_Dev_Resume.pdf" className="nav-resume">
              📄 Resume
            </a>
          </li>
          <li><a href="#contact" className="nav-cta">Hire Me</a></li>
        </ul>

        {/* Hamburger button */}
        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <a href="#about" onClick={close}>About</a>
        <a href="#stack" onClick={close}>Tech Stack</a>
        <a href="#projects" onClick={close}>Work</a>
        <a href="#education" onClick={close}>Education</a>
        <a href="#experience" onClick={close}>Experience</a>
        <div className="mobile-menu-actions">
          <a href="/Resume.pdf" download="Swana_Dev_Resume.pdf" className="btn-outline" onClick={close}>
            📄 Resume
          </a>
          <a href="#contact" className="btn-fill" onClick={close}>
            Hire Me
          </a>
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && <div className="menu-backdrop" onClick={close} />}
    </>
  )
}

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            Android &amp; Web Developer &nbsp;·&nbsp; Open to Opportunities
          </div>

          <h1 className="hero-display">
            Swana<br />
            <em>Dev.</em>
          </h1>

          <div className="hero-bottom">
            <p className="hero-tagline">
              Android &amp; web developer focused on building modern applications
              using Kotlin, Jetpack Compose, React.js, and scalable backend
              technologies.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn-fill">View Work →</a>
              <a href="#contact" className="btn-outline">Let&apos;s Talk</a>
            </div>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <img src="/pic_resume.jpg" alt="Swana Dev" className="hero-photo" />
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <div className="stat-n">2</div>
          <div className="stat-l">Internships</div>
        </div>
        <div className="stat">
          <div className="stat-n">5+</div>
          <div className="stat-l">Projects Built</div>
        </div>
        <div className="stat">
          <div className="stat-n">8.69</div>
          <div className="stat-l">CGPA</div>
        </div>
        <div className="stat">
          <div className="stat-n">CSE</div>
          <div className="stat-l">B.Tech &apos;26</div>
        </div>
      </div>

    </section>
  )
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────

function About() {
  const [ref, show] = useFadeIn()

  return (
    <section className="section" id="about">
      <p className="sec-label">About</p>
      <div className="about-grid" ref={ref}>
        <div className={`fi${show ? ' show' : ''}`}>
          <h2 className="about-headline">
            Building apps that <em>people actually use.</em>
          </h2>
        </div>
        <div className={`about-body fi fi-d2${show ? ' show' : ''}`}>
          <p>
            I&apos;m Swana Dev — an Android &amp; web developer with a passion for
            crafting clean, performant applications. I specialise in Kotlin and
            Jetpack Compose on Android, and React.js on the web.
          </p>
          <p>
            Currently interning as an Android Developer at Magna Yuma Pvt Ltd,
            building production-grade apps with modern architecture patterns.
            I care deeply about code quality, design, and the user experience.
          </p>

          <div className="skills-bars">
            {proficiencies.map((s) => (
              <div key={s.name} className="s-row">
                <div className="s-info">
                  <span className="s-name">{s.name}</span>
                </div>
                <div className="s-track">
                  <div className="s-fill" style={{ width: show ? `${s.pct}%` : '0%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── EDUCATION ───────────────────────────────────────────────────

function Education() {
  const [ref, show] = useFadeIn()

  return (
    <section className="section" id="education">
      <p className="sec-label">Education</p>
      <div className="exp-list" ref={ref}>
        {education.map((e, i) => (
          <div
            key={e.degree}
            className={`exp-item fi fi-d${i + 1}${show ? ' show' : ''}`}
          >
            <div className="exp-year">{e.year}</div>
            <div className="exp-body">
              <div className="exp-period">{e.period}</div>
              <div className="exp-role">{e.degree}</div>
              <div className="exp-company">{e.institute}</div>
              <span className="edu-score">{e.score}</span>
              <p className="exp-desc" style={{ marginTop: '0.6rem' }}>{e.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── SKILLS CHIP GRID ────────────────────────────────────────────────────────

function Skills() {
  const [ref, show] = useFadeIn()

  return (
    <section className="section section-alt" id="stack">
      <p className="sec-label">Tech Stack</p>
      <div className="skills-grid" ref={ref}>
        {skills.map((s, i) => (
          <div
            key={s.name}
            className={`skill-chip fi${show ? ' show' : ''}`}
            style={{ transitionDelay: `${i * 0.04}s` }}
          >
            <span className="skill-chip-icon">{s.icon}</span>
            <span className="skill-chip-name">{s.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── PROJECTS BENTO ──────────────────────────────────────────────────────────

function Projects() {
  const [ref, show] = useFadeIn()
  const featured = projects.find(p => p.featured)
  const rest = projects.filter(p => !p.featured)

  return (
    <section className="section" id="projects">
      <p className="sec-label">Selected Work</p>
      <div className="bento" ref={ref}>

        {/* Featured card */}
        {featured && (
          <div className={`bento-card bento-featured fi${show ? ' show' : ''}`}>
            <div className="bento-row-top">
              <div className="bento-icon">{featured.icon}</div>
              <div className="bento-links">
                {featured.github && (
                  <a href={featured.github} className="bento-link" title="GitHub" aria-label="GitHub">🐙</a>
                )}
                {featured.playstore && (
                  <a href={featured.playstore} className="bento-link" title="Play Store" aria-label="Play Store">▶</a>
                )}
              </div>
            </div>
            <div className="bento-title">{featured.title}</div>
            <p className="bento-desc">{featured.description}</p>
            <div className="bento-tags">
              {featured.tags.map(t => <span key={t} className="bento-tag">{t}</span>)}
            </div>
          </div>
        )}

        {/* Rest */}
        {rest.map((p, i) => (
          <div
            key={p.title}
            className={`bento-card fi fi-d${i + 1}${show ? ' show' : ''}`}
          >
            <div className="bento-row-top">
              <div className="bento-icon">{p.icon}</div>
              <div className="bento-links">
                {p.github && (
                  <a href={p.github} className="bento-link" title="GitHub" aria-label="GitHub">🐙</a>
                )}
                {p.playstore && (
                  <a href={p.playstore} className="bento-link" title="Play Store" aria-label="Play Store">▶</a>
                )}
              </div>
            </div>
            <div className="bento-title">{p.title}</div>
            <p className="bento-desc">{p.description}</p>
            <div className="bento-tags">
              {p.tags.map(t => <span key={t} className="bento-tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

function Experience() {
  const [ref, show] = useFadeIn()

  return (
    <section className="section section-alt" id="experience">
      <p className="sec-label">Experience</p>
      <div className="exp-list" ref={ref}>
        {experience.map((e, i) => (
          <div
            key={e.role}
            className={`exp-item fi fi-d${i + 1}${show ? ' show' : ''}`}
          >
            <div className="exp-year">{e.year}</div>
            <div className="exp-body">
              <div className="exp-period">{e.period}</div>
              <div className="exp-role">{e.role}</div>
              <div className="exp-company">@ {e.company}</div>
              <p className="exp-desc">{e.desc}</p>
              <div className="exp-tags">
                {e.tags.map(t => <span key={t} className="exp-tag">{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact() {
  const [ref, show] = useFadeIn()

  return (
    <section className="section section-dark" id="contact">
      <p className="sec-label-dk">Get In Touch</p>
      <div className="contact-inner" ref={ref}>
        <h2 className={`contact-heading fi${show ? ' show' : ''}`}>
          Let&apos;s build<br />
          something <em>great.</em>
        </h2>
        <p className={`contact-sub fi fi-d1${show ? ' show' : ''}`}>
          Open to full-time roles, internships, freelance projects, and interesting
          collaborations. My inbox is always open — don&apos;t be a stranger.
        </p>
        <div className={`contact-row fi fi-d2${show ? ' show' : ''}`}>
          <a href="mailto:swanadev@gmail.com" className="contact-email" id="email-link">
            swanadev@gmail.com
          </a>
          <div className="contact-socials">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn" id="linkedin-link">
              💼 LinkedIn
            </a>
            <a href="/Resume.pdf" download="Swana_Dev_Resume.pdf" className="social-btn" id="resume-link">
              📄 Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="footer">
      <p>swana<span>.</span>dev &copy; {new Date().getFullYear()}</p>
      <p>Android &amp; Web Developer · Built with React.</p>
    </footer>
  )
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </>
  )
}
