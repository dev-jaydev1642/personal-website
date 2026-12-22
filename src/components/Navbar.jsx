import { Menu, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useTranslation } from '../i18n/LanguageContext'
import { INITIALS, NAME } from '../constants/personal'

const links = ['work', 'experience', 'skills', 'education', 'contact']

export default function Navbar({ isDark, toggleTheme }) {
  const { t, lang, toggleLang } = useTranslation()

  return (
    <nav className="sticky top-0 z-40 bg-page/90 backdrop-blur border-b px-5 sm:px-8">
      <div className="max-w-6xl mx-auto h-16 flex items-center justify-between">
        <a href="#top" className="font-bold text-lg text-ink border-l-4 border-l-amber pl-3" aria-label={NAME}>
          {INITIALS}
        </a>
        <div className="flex items-center gap-1 text-soft">
          <div className="hidden md:flex items-center mr-2">
            {links.map((l) => (
              <Button key={l} asChild variant="ghost" className="h-11 px-3 text-[15px] font-normal">
                <a href={`#${l}`}>{t(`nav.${l}`)}</a>
              </Button>
            ))}
          </div>
          <Button variant="ghost" size="icon" onClick={toggleLang} aria-label={t('nav.lang')} title={t('nav.lang')} className="font-bold">
            {lang === 'en' ? 'हि' : 'EN'}
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={t('nav.theme')} title={t('nav.theme')}>
            {isDark ? <Sun /> : <Moon />}
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t('nav.menu')} className="md:hidden">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined}>
              <SheetTitle>{t('nav.menu')}</SheetTitle>
              <div className="mt-6 flex flex-col">
                {links.map((l) => (
                  <SheetClose key={l} asChild>
                    <a href={`#${l}`} className="py-3 text-lg text-ink border-b">{t(`nav.${l}`)}</a>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
