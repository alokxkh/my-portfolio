import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const resumePath = '/resume.pdf'

export default function ResumeSection() {
  return (
    <section
      className="section section-tinted resume-section"
      id="resume"
      aria-labelledby="resume-title"
    >
      <div className="container">
        <SectionHeading eyebrow="07 — RESUME" title="Resume" id="resume-title" />
        <Reveal className="resume-content">
          <div className="resume-actions">
            <a
              className="button button-primary"
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume <ArrowUpRight size={17} aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a
              className="button button-secondary"
              href={resumePath}
              download="Alok_Kharwar_Resume.pdf"
            >
              Download Resume <ArrowDownToLine size={17} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
