import { createRoot } from 'react-dom/client'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/space-grotesk/700.css'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import LearningJourney from './components/LearningJourney'
import Contact from './components/Contact'
import Footer from './components/Footer'
createRoot(document.getElementById('root')).render(<>
  <Navbar/><main><Hero/><About/><Skills/><Projects/><Education/><LearningJourney/><Contact/></main><Footer/>
</>)
