import { useState } from 'react'
import { Section, Socials } from './ui'
import { site } from '../data/site'
export default function Contact() {
  const [status, setStatus] = useState(''), ready = site.formEndpoint || site.email
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget, data = new FormData(form)
    if (!site.formEndpoint) { location.href = `mailto:${site.email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(`${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`)}`; return }
    setStatus('Sending…')
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!r.ok) throw 0
      form.reset(); setStatus('Message sent.')
    } catch { setStatus('Message not sent. Please try again or email me.') }
  }
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-5"><p className="text-soft">Open to internships in Data Science, Python, AI/ML and software development.</p><Socials/></div>
        <form onSubmit={submit} className="space-y-3">
          {['name','email','subject'].map(n => <input key={n} name={n} type={n === 'email' ? 'email' : 'text'} required placeholder={n[0].toUpperCase() + n.slice(1)} aria-label={n} className="field"/>)}
          <textarea name="message" required rows="5" placeholder="Message" aria-label="message" className="field"/>
          <button className="btn primary" disabled={!ready}>Send message</button>
          <p className="text-sm text-soft" role="status">{ready ? status : 'The form isn’t active yet.'}</p>
        </form>
      </div>
    </Section>
  )
}
