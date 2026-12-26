import { Section } from './ui'
const items = ['Data Science','Machine Learning','Python Libraries','Deep Learning Fundamentals','NLP Fundamentals','Data Structures & Algorithms using Java']
export default () => (
  <Section id="learning" title="Currently exploring">
    <p className="-mt-4 mb-6 text-soft">These are ongoing areas of study.</p>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(i => <li key={i} className="card !p-5 font-semibold">{i}</li>)}</ul>
  </Section>
)
