import { SiPython, SiC, SiOpenjdk, SiHtml5, SiCss, SiJavascript, SiNumpy, SiPandas, SiJupyter, SiGit, SiGithub, SiFigma, SiJira } from 'react-icons/si'
import { Code2, BarChart3, Brain, Network, Wrench, Globe } from 'lucide-react'
export const icons = { Python: SiPython, C: SiC, Java: SiOpenjdk, 'Java for DSA': SiOpenjdk, HTML: SiHtml5, CSS: SiCss, JavaScript: SiJavascript, NumPy: SiNumpy, Pandas: SiPandas, 'Jupyter Notebook': SiJupyter, Git: SiGit, GitHub: SiGithub, Figma: SiFigma, Jira: SiJira }
// "Name|label" adds a label next to a skill.
export const groups = [
 ['Python and Data Science', BarChart3, true, ['Python Fundamentals','NumPy','Pandas','Data Science','Data Analysis','Data Visualization','Jupyter Notebook']],
 ['Artificial Intelligence and Machine Learning', Brain, true, ['Artificial Intelligence (AI)','Machine Learning (ML)','Model Training Fundamentals','Deep Learning (DL)|Basics','Natural Language Processing (NLP)|Basics']],
 ['Programming Languages', Code2, false, ['Python','C','Java|Currently Learning']],
 ['Web Development', Globe, false, ['HTML','CSS','JavaScript','Python Full Stack Development']],
 ['Data Structures and Algorithms', Network, false, ['Data Structures & Algorithms (DSA)|Currently Learning','Java for DSA|Currently Learning','Problem Solving']],
 ['Tools and Platforms', Wrench, false, ['Git','GitHub','VS Code','Jupyter Notebook','Figma','Canva','Jira']],
]
