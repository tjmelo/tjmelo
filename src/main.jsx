import { createRoot } from 'react-dom/client'
import Header from './components/Header'
import Hero from './components/Hero'
import { AboutSection, ContactSection, ExperienceSection, Footer, StackMarquee, WorkSection } from './components/Sections'
import './style.css'

function App() {
  return <main className="min-h-screen overflow-x-clip bg-[#333] text-white"><Header/><Hero/><StackMarquee/><WorkSection/><AboutSection/><ExperienceSection/><ContactSection/><Footer/></main>
}

createRoot(document.getElementById('root')).render(<App />)
