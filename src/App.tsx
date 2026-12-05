import { About } from './components/About'
import { Header } from './components/Header'
import { Contact, Experience, Footer, Projects, Stack, Story } from './components/Sections'
import { SideNav } from './components/SideNav'
import { sections } from './data/profile'
import { useActiveSection, useReveal } from './hooks/useScroll'

const ids = sections.map((s) => s.id)

export default function App() {
  const active = useActiveSection(ids)
  useReveal()

  return (
    <>
      <Header active={active} />
      <SideNav active={active} />
      <main className="mx-auto max-w-[1040px] px-4 pt-24 sm:px-6 sm:pt-28 lg:pl-56 lg:pr-8 xl:max-w-[1180px]">
        <About />
        <Projects />
        <Stack />
        <Experience />
        <Story />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
