import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  Mail,
  Network,
} from 'lucide-react'
import Navigation from './components/Navigation.jsx'
import ContributionGraph from './components/ContributionGraph.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import Reveal from './components/Reveal.jsx'
import ResumeSection from './components/ResumeSection.jsx'
import SectionHeading from './components/SectionHeading.jsx'
import './App.css'

const projects = [
  {
    number: '02',
    title: 'The Research Desk',
    summary: 'An AI agent project focused on news sentiment and fact-checking.',
    technologies: ['AI agents', 'News sentiment', 'Fact-checking'],
    Icon: Network,
    repository: 'https://github.com/alokxkh/the-research-desk',
  },
]

const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'TypeScript'],
  },
  {
    title: 'Frameworks & tools',
    items: ['FastAPI', 'Flask', 'React', 'Tailwind CSS', 'Supabase'],
  },
  {
    title: 'Areas of focus',
    items: [
      'AI / ML',
      'Deep learning',
      'AI agents',
      'Full-stack development',
      'DSA',
      'Cloud computing',
      'News sentiment',
      'Fact-checking',
    ],
  },
]

const certifications = [
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Certified Machine Learning Engineer – Associate',
    score: '825',
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    score: '718',
  },
  {
    issuer: 'Andrew Ng (Coursera)',
    title: 'AI for Everyone',
  },
]

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            AI · Full-stack development
          </p>
          <h1 id="hero-title">
            <span className="hero-name">Alok Kharwar.</span>
          </h1>
          <p className="hero-lede">
            Computer Science (AI) student at KIET Group of Institutions,
            interested in applied AI, machine learning, and full-stack development.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore projects <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="#contact">
              Get in touch
            </a>
          </div>
          <ul className="hero-socials" aria-label="Social profiles">
            <li>
              <a href="https://github.com/alokxkh" target="_blank" rel="noopener noreferrer">
                <ArrowUpRight size={15} aria-hidden="true" /> GitHub
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/alok-kharwar-282b08328"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ArrowUpRight size={15} aria-hidden="true" /> LinkedIn
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="hero-side">
          <div className="hero-monogram-panel" aria-hidden="true">
            <p className="panel-kicker">Developer portfolio</p>
            <span className="monogram">AK</span>
            <span className="monogram-rule" />
            <div className="panel-foot">
              <span>AI</span>
              <span>SOFTWARE</span>
            </div>
          </div>
          <p className="hero-side-note">
            B.Tech CSE (AI)
            <span>KIET Group of Institutions</span>
          </p>
        </div>
      </div>
    </section>
  )
}

function About() {
  const interests = [
    'Artificial intelligence',
    'Machine learning',
    'Deep learning',
    'Full-stack development',
    'Data structures & algorithms',
    'Cloud computing',
  ]

  return (
    <section className="section section-about" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading eyebrow="01 — Overview" title="About me" id="about-title" />
        <Reveal className="about-layout">
          <div className="about-copy">
            <p>
              I’m Alok, a B.Tech CSE (AI) student at KIET Group of Institutions.
              I’m interested in the ways AI and software engineering can come
              together in useful, well-crafted products.
            </p>
            <p>
              I explore these interests through projects spanning AI, machine
              learning, and full-stack development, while continuing to build
              my foundations in computer science.
            </p>
          </div>
          <aside className="interest-panel" aria-labelledby="interests-title">
            <h3 id="interests-title">Areas of interest</h3>
            <ul>
              {interests.map((interest) => <li key={interest}>{interest}</li>)}
            </ul>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section section-tinted" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          eyebrow="02 — Tech stack"
          title="Tech stack"
          id="skills-title"
          description="Technologies and topics I work with across my projects and studies."
        />
        <Reveal className="skills-grid">
          {skillGroups.map(({ title, items }, index) => (
            <div className="skill-group" key={title}>
              <span className="skill-index">0{index + 1}</span>
              <h3>{title}</h3>
              <ul className="tag-list">
                {items.map((item) => <li className="tag" key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          eyebrow="03 — Selected work"
          title="Featured projects"
          id="projects-title"
          description="A selection of projects exploring AI, web development, and developer tools."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <Reveal className="project-reveal" key={project.number}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section
      className="section section-tinted"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="04 — Community"
          title="Experience & open source"
          id="experience-title"
          description="Open-source participation alongside my academic work."
        />
        <Reveal className="timeline-card">
          <span className="timeline-date">2026</span>
          <div className="timeline-rule" aria-hidden="true" />
          <div className="timeline-copy">
            <p className="timeline-label">Open source program</p>
            <h3>GirlScript Summer of Code</h3>
          </div>
          <Code2 className="timeline-icon" size={25} strokeWidth={1.5} aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  )
}

function Credentials() {
  return (
    <>
      <section
        className="section"
        id="certifications"
        aria-labelledby="certifications-title"
      >
        <div className="container">
          <SectionHeading
            eyebrow="05 — Certification"
            title="Certification"
            id="certifications-title"
          />
          <div className="certification-list">
            {certifications.map(({ issuer, title, score }) => (
              <Reveal className="credential-card" key={title}>
                <div className="credential-icon">
                  <Award size={23} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="credential-copy">
                  <p className="credential-label">{issuer}</p>
                  <h3>{title}</h3>
                </div>
                {score && <p className="credential-score">Score <strong>{score}</strong></p>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section-tinted"
        id="education"
        aria-labelledby="education-title"
      >
        <div className="container">
          <SectionHeading
            eyebrow="06 — Education"
            title="Education"
            id="education-title"
          />
          <Reveal className="education-card">
            <div className="credential-icon">
              <BookOpen size={23} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="credential-copy">
              <p className="credential-label">Undergraduate degree</p>
              <h3>B.Tech CSE (AI)</h3>
              <p className="education-institution">KIET Group of Institutions</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div>
          <SectionHeading
            eyebrow="09 — Contact"
            title="Let’s connect."
            id="contact-title"
          />
          <p className="contact-intro">
            For opportunities, collaboration, or a conversation about technology, feel free to reach out.
          </p>
        </div>
        <div className="contact-details">
          <a className="contact-email" href="mailto:alok.860111@gmail.com">
            <Mail size={19} aria-hidden="true" />
            alok.860111@gmail.com
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <ul className="contact-socials">
            <li>
              <a href="https://github.com/alokxkh" target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={15} aria-hidden="true" />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/alok-kharwar-282b08328"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home">Alok Kharwar<span>.</span></a>
        <p>© {new Date().getFullYear()} Alok Kharwar</p>
        <a className="back-to-top" href="#home">
          Back to top <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Credentials />
        <ContributionGraph />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
