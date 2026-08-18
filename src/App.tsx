import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react'
import { BackgroundGrid } from '@/components/background-grid'
import { BootSequence } from '@/components/boot-sequence'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { StatusBar } from '@/components/layout/status-bar'
import { About } from '@/sections/about'
import { Activity } from '@/sections/activity'
import { Bio } from '@/sections/bio'
import { Contact } from '@/sections/contact'
import { Experience } from '@/sections/experience'
import { Hero } from '@/sections/hero'
import { Links } from '@/sections/links'
import { Projects } from '@/sections/projects'
import { Skills } from '@/sections/skills'
import { settings, ui } from '@/data/portfolio'
import { useActiveSection } from '@/hooks/use-active-section'
import { useBoot } from '@/hooks/use-boot'

const CommandPalette = lazy(() =>
  import('@/components/layout/command-palette').then((module) => ({ default: module.CommandPalette })),
)

export default function App() {
  const { booting, finish } = useBoot()
  const [navOpen, setNavOpen] = useState(false)
  const [navMounted, setNavMounted] = useState(false)
  const sectionIds = useMemo(() => ui.nav.map((item) => item.id), [])
  const active = useActiveSection(sectionIds)

  const openNav = useCallback(() => {
    setNavMounted(true)
    setNavOpen(true)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setNavMounted(true)
        setNavOpen((value) => !value)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <BackgroundGrid />

      {booting && <BootSequence onFinish={finish} />}

      <a
        href="#bio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:border focus:border-rule-strong focus:bg-paper focus:px-3 focus:py-2 focus:font-mono focus:text-mono"
      >
        {ui.labels.skipToContent}
      </a>

      <Header active={active} />

      <main>
        <Hero />
        <Bio />
        <Links />
        <Skills />
        <Activity />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />

      {settings.statusBar.enabled && <StatusBar active={active} onOpenNav={openNav} />}

      {navMounted && (
        <Suspense fallback={null}>
          <CommandPalette open={navOpen} onOpenChange={setNavOpen} />
        </Suspense>
      )}
    </>
  )
}
