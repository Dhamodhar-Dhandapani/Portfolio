import { useState } from 'react'
import './App.css'

const projects = [
  {
    number: '01',
    name: 'Agro Trace',
    type: 'Team project',
    description:
      'A crop traceability platform built by a four-person team, connecting a YOLOv8 vision model with a secure MySQL data layer through REST APIs.',
    technologies: ['Python', 'YOLOv8', 'CNN', 'REST APIs', 'MySQL'],
    tone: 'green',
    mark: 'AT',
  },
  {
    number: '02',
    name: 'Derm AI',
    type: 'AI / healthcare',
    description:
      'A Flask service for supervised CNN models, designed to run medical-image inference and return results in real time.',
    technologies: ['Python', 'Flask', 'CNN', 'REST APIs'],
    tone: 'lavender',
    mark: 'DA',
  },
  {
    number: '03',
    name: 'Solar Power Optimization',
    type: 'Machine learning',
    description:
      'A Random Forest model that estimates current and voltage ranges from IR values to calculate optimal duty cycles for MATLAB simulation.',
    technologies: ['Python', 'Random Forest', 'MATLAB', 'Machine learning'],
    tone: 'yellow',
    mark: 'SP',
  },
  {
    number: '04',
    name: 'Agro Sphere',
    type: 'Hackathon · team lead',
    description:
      'A smart-farming app concept with a Python backend for real-time weather and crop-recommendation APIs, developed with a cross-functional team.',
    technologies: ['Python', 'React Native', 'REST APIs', 'SQL'],
    tone: 'blue',
    mark: 'AS',
  },
  {
    number: '05',
    name: 'Weed Detection AI',
    type: 'Computer vision',
    description:
      'An image-classification pipeline using agricultural imagery to train ResNet50 and CNN models for automated weed detection.',
    technologies: ['Python', 'OpenCV', 'CNN', 'ResNet50'],
    tone: 'orange',
    mark: 'WD',
  },
  {
    number: '06',
    name: 'Hotel Agent',
    type: 'Agentic AI',
    description:
      'An intelligent AI-powered virtual receptionist for hotels, built with LangChain, LangGraph, RAG, and a PostgreSQL backend.',
    technologies: ['Python', 'PostgreSQL', 'LangChain', 'LangGraph', 'RAG'],
    tone: 'lavender',
    mark: 'HA',
  },
]

const skillGroups = [
  {
    label: 'Languages',
    skills: ['Java', 'Python', 'JavaScript'],
  },
  {
    label: 'Web development',
    skills: ['React', 'React Native', 'Node.js', 'Spring Boot', 'FastAPI', 'Flask'],
  },
  {
    label: 'AI & machine learning',
    skills: ['Agentic AI', 'CNN', 'YOLOv8', 'ResNet50', 'Model evaluation'],
  },
  {
    label: 'Data & engineering',
    skills: ['MySQL', 'PostgreSQL', 'REST APIs', 'System design', 'Git & GitHub', 'Jenkins', 'Azure DevOps', 'Agile SDLC'],
  },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M10 3.5v8m0 0 3-3m-3 3-3-3M4.5 13v3.5h11V13" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Dhamodhar D, home">
          <span className="brand-mark">D</span>
          <span className="brand-name">Dhamodhar D</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`navigation${menuOpen ? ' navigation-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> SOFTWARE ENGINEER · AI / ML</p>
            <h1>
              Building useful
              <br />
              things with <span>code</span>
              <span className="hero-period">.</span>
            </h1>
            <p className="hero-description">
              I&apos;m Dhamodhar — a computer science engineering student who enjoys turning
              thoughtful ideas into practical web and AI-powered experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-light" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Dhamodhar-D-Resume.pdf">
                <DownloadIcon /> Download resume
              </a>
            </div>
            <div className="hero-location">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M16 8.5c0 4.2-6 9-6 9s-6-4.8-6-9a6 6 0 1 1 12 0Z" />
                <circle cx="10" cy="8.5" r="2" />
              </svg>
              <span>Tiruchirappalli, Tamil Nadu, India</span>
            </div>
          </div>

          <div className="hero-art" aria-label="A visual introduction to my work" role="img">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="art-spark spark-one">✳</div>
            <div className="art-spark spark-two">✳</div>
            <div className="art-card art-card-main">
              <div className="art-card-top">
                <span className="art-indicator"><i /> OPEN TO IDEAS</span>
                <span className="art-card-index">01 / 04</span>
              </div>
              <div className="passport-photo-frame">
                <img
                  className="passport-photo"
                  src={`${import.meta.env.BASE_URL}passport-photo.png`}
                  alt="Dhamodhar D"
                  onError={(event) => {
                    event.currentTarget.onerror = null
                    event.currentTarget.src = '/profile-placeholder.svg'
                  }}
                />
              </div>
              <p className="art-name">Curious by nature.<br />Engineer by choice.</p>
              <div className="art-rule" />
              <div className="art-card-bottom">
                <span>WEB DEVELOPMENT</span>
                <span>AI &amp; ML</span>
                <span>✳</span>
              </div>
            </div>
            <div className="art-chip chip-top"><span className="chip-icon">{"{ }"}</span><span>JavaScript</span></div>
            <div className="art-chip chip-bottom"><span className="chip-icon chip-neural">✳</span><span>Machine learning</span></div>
            <div className="art-coordinate">10° 47&apos; N&nbsp; / &nbsp;78° 41&apos; E</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro section-wrap section-spacing" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 — A LITTLE ABOUT ME</p>
            <h2>Curiosity is where<br />good work <span>begins.</span></h2>
          </div>
          <div className="intro-copy">
            <p>
              I recently graduated with a B.E. (Hons) in Computer Science and Engineering,
              focused on Full Stack Development. I like working across the stack — from shaping
              responsive interfaces to building APIs and exploring machine-learning models.
            </p>
            <p>
              I&apos;ve led student project teams, contributed to a full-stack internship, and
              presented research at academic conferences. I bring a curious mindset, clear
              communication, and a steady focus on solving the problem in front of me.
            </p>
            <a className="text-link" href="mailto:dhamodhar1967098@gmail.com">
            Say hello <ArrowIcon diagonal />
            </a>
          </div>
          <div className="intro-stats" aria-label="Quick facts">
            <div><strong>9.056</strong><span>CGPA</span></div>
            <div><strong>06</strong><span>Completed projects</span></div>
            <div><strong>2026</strong><span>Class of 2026</span></div>
          </div>
        </section>

        <section className="projects-section section-spacing" id="projects">
          <div className="section-wrap">
            <div className="section-topline">
              <div className="section-heading">
                <p className="eyebrow">02 — SELECTED WORK</p>
                <h2>Projects with<br /><span>a purpose.</span></h2>
              </div>
              <p className="section-aside">
                A selection of academic and hackathon work exploring practical problems
                through software, data, and machine learning.
              </p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className={`project-card project-${project.tone}`} key={project.number}>
                  <div className="project-card-top">
                    <span className="project-number">{project.number} / 06</span>
                    <span className="project-type">{project.type}</span>
                  </div>
                  <div className="project-mark" aria-hidden="true">{project.mark}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className="tag-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-wrap section-spacing" id="experience">
          <div className="section-heading">
            <p className="eyebrow">03 — EXPERIENCE &amp; EDUCATION</p>
            <h2>Learning by<br /><span>doing.</span></h2>
          </div>
          <div className="timeline">
            <article className="timeline-entry">
              <div className="timeline-date">SUMMER 2025 · 4 WEEKS</div>
              <div className="timeline-content">
                <h3>Full Stack Intern <span>↗</span></h3>
                <p className="timeline-org">CodTech IT Solutions · Remote · Hyderabad, India</p>
                <p>Developed responsive web features and designed RESTful APIs to support seamless frontend-to-backend integration.</p>
              </div>
            </article>
            <article className="timeline-entry">
              <div className="timeline-date">2022 — 2026</div>
              <div className="timeline-content">
                <h3>B.E. (Hons), Computer Science &amp; Engineering</h3>
                <p className="timeline-org">Full Stack Development · Saranathan College of Engineering</p>
                <p>CGPA: <strong>9.056</strong></p>
              </div>
            </article>
            <article className="timeline-entry">
              <div className="timeline-date">2020 — 2022</div>
              <div className="timeline-content">
                <h3>Higher Secondary Education</h3>
                <p className="timeline-org">Holy Cross Matric Hr. Sec. School</p>
                <p>Scored <strong>89.67%</strong></p>
              </div>
            </article>
          </div>
        </section>

        <section className="skills-section section-spacing" id="skills">
          <div className="section-wrap">
            <div className="section-topline">
              <div className="section-heading">
                <p className="eyebrow">04 — MY TOOLKIT</p>
                <h2>Tools I use<br />to make <span>things.</span></h2>
              </div>
              <p className="section-aside">
                A growing toolkit across software development, AI, and collaborative
                engineering. Always room for one more thing to learn.
              </p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <div className="skill-group" key={group.label}>
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.label}</h3>
                  <ul className="tag-list">
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="beyond-section section-wrap section-spacing" id="beyond">
          <div className="section-heading">
            <p className="eyebrow">05 — BEYOND THE CODE</p>
            <h2>Good work is<br />a <span>team effort.</span></h2>
          </div>
          <div className="beyond-grid">
            <article className="beyond-card">
              <span className="beyond-icon">✳</span>
              <p className="eyebrow">RESEARCH &amp; CONFERENCES</p>
              <h3>Sharing what I learn.</h3>
              <p>Published technical research in IJCRT and presented scientific findings at MSET and ICAVCNS.</p>
            </article>
            <article className="beyond-card">
              <span className="beyond-icon">↗</span>
              <p className="eyebrow">RECOGNITION</p>
              <h3>Progress worth celebrating.</h3>
              <p>Academic Excellence Award (2022–2024) and Best Project Idea Award from the Institution of Engineers (India).</p>
            </article>
            <article className="beyond-card">
              <span className="beyond-icon">⌘</span>
              <p className="eyebrow">COMMUNITY</p>
              <h3>Building things together.</h3>
              <p>Core Executive Member at Turing Guild Club, organizing tech events; NSS Volunteer (2022–2024).</p>
            </article>
            <article className="beyond-card">
              <span className="beyond-icon">✓</span>
              <p className="eyebrow">CERTIFICATIONS</p>
              <h3>Learning with intention.</h3>
              <p>NPTEL Java Programming and Microsoft Certified: Azure AI Fundamentals (AI-900).</p>
            </article>
          </div>
          <div className="languages-row">
            <span>LANGUAGES</span>
            <p>Tamil <i /> English</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-wrap">
            <p className="eyebrow">06 — HAVE A PROJECT IN MIND?</p>
            <h2>Let&apos;s make<br />something <span>meaningful.</span></h2>
            <a className="button button-cream" href="mailto:dhamodhar1967098@gmail.com">
              Get in touch <ArrowIcon diagonal />
            </a>
            <div className="contact-details">
              <a href="mailto:dhamodhar1967098@gmail.com">dhamodhar1967098@gmail.com</a>
              <a href="tel:+917598826506">+91 75988 26506</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">D</span>
          <span className="brand-name">Dhamodhar D</span>
        </a>
        <p>Designed with curiosity in Tiruchirappalli, India.</p>
        <div className="footer-links">
          <a href="https://github.com/Dhamodhar-Dhandapani" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
          <a href="https://www.linkedin.com/in/dhamodhar-d-5a758425b/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} download="Dhamodhar-D-Resume.pdf">Resume <DownloadIcon /></a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Dhamodhar D</span>
      </footer>
    </>
  )
}

export default App
