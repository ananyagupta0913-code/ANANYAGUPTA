import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Resume } from './ui'
const links = ['home','about','skills','projects','education','contact']
export default function Navbar() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4
      setActive(atEnd ? 'contact' : links.filter(id => document.getElementById(id)?.getBoundingClientRect().top <= 140).pop() || 'home')
    }
    onScroll(); addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#home" className="font-display text-lg font-bold">Ananya Gupta</a>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
        <div className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-4 border-b border-line bg-ink p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:p-0`}>
          {links.map(id => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`text-sm capitalize ${active === id ? 'text-violet' : 'text-soft hover:text-white'}`}>{id}</a>)}
          <Resume/>
        </div>
      </nav>
    </header>
  )
}
