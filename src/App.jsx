import useTheme from './hooks/useTheme'
import { LanguageProvider } from './i18n/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'

export default function App() {
  const [isDark, toggleTheme] = useTheme()

  return (
    <LanguageProvider>
      <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
      </div>
    </LanguageProvider>
  )
}
