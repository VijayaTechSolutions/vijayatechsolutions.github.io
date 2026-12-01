import { useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { content } from './content'
import { waLink, CONTACT } from './config'
import { Header, Hero, Services, Products, Process, Contact, Footer } from './sections'

function readLang() {
  try {
    const saved = localStorage.getItem('vts-lang')
    if (saved === 'en' || saved === 'ta') return saved
  } catch (e) {}
  return 'en'
}

export default function App() {
  const [lang, setLang] = useState(readLang)
  const t = content[lang]
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.4 })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('vts-lang', lang)
    } catch (e) {}
  }, [lang])

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Header t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Services t={t} />
        <Products t={t} />
        <Process t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <motion.a
        className="fab"
        href={waLink(t.contact.waGreeting)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.cta.whatsapp}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.6, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle size={26} aria-hidden="true" />
      </motion.a>
    </MotionConfig>
  )
}
