import { Section } from './ui'
const paras = ['I am pursuing a B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at SRMCEM, Lucknow.',
'My technical learning journey includes Python programming, web development, Data Science, and Machine Learning. I have also explored Python libraries and fundamentals of model training.',
'Currently, I am strengthening my understanding of Data Science and AI/ML while learning Data Structures and Algorithms using Java.',
'I believe in learning through practical implementation and building projects that help me understand real-world applications of technology.']
const facts = [['Degree','B.Tech CSE (AIML)'],['College','SRMCEM, Lucknow'],['Graduation','2028'],['Primary language','Python'],['Current focus','Data Science & AI/ML']]
export default () => (
  <Section id="about" title="About me">
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-4 text-soft">
        <p className="text-white">I am a Computer Science and Engineering student passionate about Python development, Data Science, and Artificial Intelligence. I enjoy building practical projects, exploring emerging technologies, and continuously improving my problem-solving and development skills.</p>
        {paras.map(p => <p key={p}>{p}</p>)}
      </div>
      <dl className="grid content-start gap-3 sm:grid-cols-2">{facts.map(([k,v]) => <div key={k} className="card !p-4 last:sm:col-span-2"><dt className="text-sm text-soft">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
    </div>
  </Section>
)
