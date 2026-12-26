import { motion, useReducedMotion } from 'framer-motion'
import { Resume, Socials } from './ui'
const code = [['class ','Ananya',':'],['    degree = ','"B.Tech CSE (AIML)"',''],['    language = ','"Python"',''],['    exploring = [','"Data Science", "AI/ML"',']'],['    learning = ','"DSA with Java"',''],['',' ',''],['    def ','build','(self, idea):'],['        return ','"a practical project"','']]
export default function Hero() {
  const still = useReducedMotion()
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="glow"/>
      <motion.div initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pt-24 pb-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">Ananya Gupta</h1>
          <p className="mt-4 font-display text-xl text-blue sm:text-2xl">Python Developer | Data Science Enthusiast | Exploring AI &amp; ML</p>
          <p className="mt-5 max-w-xl text-lg text-soft">Building my foundation in Python, Data Science, and AI while transforming ideas into practical projects.</p>
          <div className="mt-8 mb-3 flex flex-wrap gap-3"><a className="btn primary" href="#projects">View Projects</a><Resume label="Download Resume"/></div>
          <Socials/>
        </div>
        <figure className="min-w-0 overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-violet/20" aria-label="Python code describing Ananya">
          <figcaption className="border-b border-line px-5 py-3 text-sm text-soft">ananya.py</figcaption>
          <pre className="overflow-x-auto p-5 text-sm leading-7">{code.map(([a,b,c], i) => <div key={i}><span className="text-violet">{a}</span><span className="text-blue">{b}</span>{c}</div>)}</pre>
        </figure>
      </motion.div>
    </section>
  )
}
