import { useEffect, useState } from 'react'

function useHeroProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frameId

    function updateProgress() {
      frameId = undefined
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      setProgress(
        Math.min(
          scrollTop / Math.max(window.innerHeight * 0.9, 1),
          1
        )
      )
    }

    function handleScroll() {
      if (frameId === undefined) {
        frameId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', handleScroll, { passive: true })
    window.addEventListener('touchmove', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', handleScroll)
      window.removeEventListener('touchmove', handleScroll)
      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return progress
}

function Header() {
  const progress = useHeroProgress()
  const contentStyle = {
    opacity: 1 - progress * 0.7,
    transform: `translate3d(0, ${progress * -24}px, 0) scale(${1 - progress * 0.04})`,
  }

  return (
    <header className="relative flex min-h-[calc(100svh-88px)] items-center overflow-hidden border-y border-[#8da995]/40 bg-[#123d2d] px-6 py-20 text-[#f3efe0] shadow-[0_18px_40px_rgba(24,56,42,.16)] sm:min-h-[min(800px,calc(100vh-88px))] sm:px-10 sm:py-28">
      <div
        className="pointer-events-none absolute -left-24 -top-32 h-72 w-[150%] rotate-[-12deg] rounded-[50%] border-2 border-[#b8c5ae]/45 transition-transform duration-300 sm:-left-40 sm:-top-44"
        style={{ transform: `translate3d(${progress * 5}%, ${progress * 42}px, 0) rotate(-12deg)` }}
      />
      <div
        className="pointer-events-none absolute -right-36 bottom-[-18%] h-72 w-[90%] rotate-[-18deg] rounded-[50%] border-2 border-[#b8c5ae]/45 transition-transform duration-300 sm:h-96"
        style={{ transform: `translate3d(${progress * -8}%, ${progress * -72}px, 0) rotate(-18deg)` }}
      />
      <div
        className="pointer-events-none absolute bottom-12 left-[12%] h-24 w-48 rotate-[-9deg] rounded-[50%] border-2 border-[#b8c5ae]/35"
        style={{ transform: `translate3d(${progress * 10}%, ${progress * -110}px, 0) rotate(-9deg)` }}
      />
      <div
        className="pointer-events-none absolute right-[18%] top-[18%] h-3 w-3 rounded-full bg-[#d7dfca] transition-transform duration-300"
        style={{ transform: `translate3d(${progress * -22}px, ${progress * 160}px, 0)` }}
      />
      <div className="relative mx-auto max-w-3xl text-center transition-[opacity,transform] duration-300" style={contentStyle}>
        <p className="mb-8 text-[0.65rem] font-medium uppercase tracking-[0.48em] text-[#cbd4c3]">
          A quiet collection of words
        </p>
        <div className="mx-auto mb-8 h-px w-16 bg-[#d7dfca]/80" />
        <h1 className="font-serif text-5xl font-normal leading-[1.05] tracking-[-0.04em] sm:text-7xl">
          Before it becomes
          <br />
          a quote.
        </h1>
        <p className="mx-auto mt-8 max-w-lg text-sm leading-7 text-[#cbd4c3] sm:text-base">
          Gather the passages that linger, the sentences that open a door, and
          the ideas that become part of your inner landscape.
        </p>
        <p className="mt-10 text-[0.62rem] uppercase tracking-[0.38em] text-[#d7dfca]">
          Vincent&apos;s library
        </p>
      </div>
      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.58rem] uppercase tracking-[0.3em] text-[#cbd4c3] transition-opacity duration-300"
        style={{ opacity: 1 - progress * 4 }}
      >
        <span>Scroll to wander</span>
        <span className="h-10 w-px bg-[#cbd4c3]/70" />
      </div>
    </header>
  )
}

export default Header