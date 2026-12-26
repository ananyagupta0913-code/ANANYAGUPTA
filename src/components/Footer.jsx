import { ArrowUp } from 'lucide-react'
import { Socials } from './ui'
import { site } from '../data/site'
export default () => (
  <footer className="border-t border-line"><div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10">
    <div><p className="font-display text-lg font-bold">{site.name}</p><p className="text-soft">{site.tagline}</p></div>
    <Socials/>
    <div className="flex items-center justify-between text-sm text-soft"><p>© {new Date().getFullYear()} {site.name}</p><a className="btn" href="#home"><ArrowUp size={16}/>Back to top</a></div>
  </div></footer>
)
