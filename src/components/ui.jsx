import { FileText } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { Mail } from 'lucide-react'
import { site } from '../data/site'
export const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20"><h2 className="mb-8 text-3xl font-bold sm:text-4xl">{title}</h2>{children}</section>
)
export const Resume = ({ label = 'Resume' }) => site.resume
  ? <a className="btn" href={site.resume} download><FileText size={16}/>{label}</a>
  : <button className="btn" disabled title="Resume PDF not added yet"><FileText size={16}/>{label} (coming soon)</button>
export const Socials = () => (
  <div className="flex flex-wrap gap-3">
    {[['GitHub', FaGithub, site.github], ['LinkedIn', FaLinkedin, site.linkedin], ['Email', Mail, site.email && `mailto:${site.email}`]].map(([n, I, href]) =>
      href ? <a key={n} className="btn" href={href} target="_blank" rel="noreferrer"><I size={16}/>{n}</a>
           : <span key={n} className="btn opacity-50"><I size={16}/>{n} coming soon</span>)}
  </div>
)
