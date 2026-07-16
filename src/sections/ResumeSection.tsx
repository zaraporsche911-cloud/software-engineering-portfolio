import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { profile } from '../data/profile'

export function ResumeSection() {
  return (
    <section className="resume-strip" id="resume">
      <div className="shell resume-strip__inner">
        <div className="resume-strip__icon"><FileText aria-hidden="true" /></div>
        <div>
          <p className="eyebrow">Resume</p>
          <h2>The concise version of my background.</h2>
          <p>Education, technical strengths, and current engineering direction in one document.</p>
        </div>
        <div className="resume-strip__actions">
          <a className="button button--primary" href={profile.resumeUrl} download>
            Download PDF <Download size={17} aria-hidden="true" />
          </a>
          <a className="text-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Open in browser <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
