import { Section } from './ui'
import { groups, icons } from '../data/skills'
export default () => (
  <Section id="skills" title="Skills">
    <div className="grid gap-5 md:grid-cols-2">{groups.map(([title, Icon, focus, items]) => (
      <div key={title} className={`card ${focus ? '!border-violet/60 bg-linear-to-br from-violet/15 to-panel' : ''}`}>
        <h3 className="mb-4 flex items-center gap-3 text-lg font-semibold"><Icon className="shrink-0 text-violet"/>{title}</h3>
        <ul className="flex flex-wrap gap-2">{items.map(item => {
          const [name, label] = item.split('|'), I = icons[name]
          return <li key={name} className={`flex flex-wrap items-center gap-2 rounded-lg border bg-ink px-3 py-2 text-sm ${name === 'Python' ? 'border-blue' : 'border-line'}`}>
            {I && <I className="text-blue" aria-hidden/>}{name}
            {label && <span className="rounded bg-violet/20 px-2 text-xs text-violet">{label}</span>}
          </li> })}
        </ul>
      </div>))}
    </div>
  </Section>
)
