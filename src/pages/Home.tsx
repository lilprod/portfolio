import { Seo } from '../components/Seo'
import { About } from '../components/sections/About'
import { Contact } from '../components/sections/Contact'
import { Experience } from '../components/sections/Experience'
import { Hero } from '../components/sections/Hero'
import { Projects } from '../components/sections/Projects'
import { Studio } from '../components/sections/Studio'
import { profile } from '../data/profile'
import { useI18n } from '../i18n'

export function Home() {
  const { l } = useI18n()

  return (
    <>
      <Seo title={`${profile.name} — ${l(profile.title)}`} description={l(profile.tagline)} path="/" />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Studio />
      <Contact />
    </>
  )
}
