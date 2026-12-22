import useTheme from './hooks/useTheme'
import { LanguageProvider } from './i18n/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'

export default function App() {
  const [isDark, toggleTheme] = useTheme()

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-page text-ink font-sans antialiased">
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <Work />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
      </div>
    </LanguageProvider>
  )
}
