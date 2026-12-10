import { useEffect, useRef, useState } from 'react'
import { LEXICON_CATEGORIES } from '../../data/lexicon'
import { canSpeak, speak } from '../../lexicon/progress'
import Passages from './Passages'

const categoryLabels = Object.fromEntries(
  LEXICON_CATEGORIES.map(({ id, label }) => [id, label])
)

export function SpeakButton({ word, className = '' }) {
  if (!canSpeak) return null

  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation()
        speak(word)
      }}
      aria-label={`Pronounce ${word}`}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-current/30 transition hover:bg-current/10 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" strokeLinejoin="round" />
        <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" strokeLinecap="round" />
      </svg>
    </button>
  )
}

function StudyCard({ word, book, revealed, rating, onReveal, onRate }) {
  return (
    <section className="relative flex min-h-full snap-start snap-always flex-col px-6 pb-8 pt-20 sm:px-10">
      <button
        type="button"
        onClick={onReveal}
        className="flex flex-1 flex-col justify-center text-left"
        aria-expanded={revealed}
      >
        <p className="mb-6 text-[0.6rem] uppercase tracking-[0.38em] text-[#9fb39f]">
          {categoryLabels[word.category]}
        </p>
        <h2 className="break-words font-serif text-5xl leading-[1.02] tracking-[-0.04em] text-[#f3efe0] sm:text-7xl">
          {word.word}
        </h2>
        <p className="mt-4 font-serif text-lg italic text-[#cbd4c3]">
          {word.partOfSpeech}
        </p>

        {revealed ? (
          <div className="mt-10 space-y-7">
            <p className="font-serif text-2xl leading-snug text-[#f3efe0] sm:text-3xl">
              {word.definition}
            </p>
            {word.forms.length > 0 && (
              <div>
                <p className="mb-2 text-[0.58rem] uppercase tracking-[0.32em] text-[#9fb39f]">
                  Word forms
                </p>
                <p className="text-sm text-[#cbd4c3]">
                  {[word.word, ...word.forms].join(' · ')}
                </p>
              </div>
            )}
            <Passages word={word} book={book} tone="dark" />
          </div>
        ) : (
          <p className="mt-12 text-[0.62rem] uppercase tracking-[0.32em] text-[#9fb39f]">
            Tap to reveal
          </p>
        )}
      </button>

      <div className="flex items-center gap-3">
        <SpeakButton word={word.word} className="text-[#cbd4c3]" />
        {revealed && (
          <>
            <button
              type="button"
              onClick={() => onRate(false)}
              className={`flex-1 whitespace-nowrap rounded-full border px-3 py-3.5 text-xs uppercase tracking-[0.12em] transition ${
                rating === false
                  ? 'border-[#e0a596] bg-[#e0a596] text-[#3a1f19]'
                  : 'border-[#cbd4c3]/50 text-[#f3efe0] hover:bg-white/10'
              }`}
            >
              Still learning
            </button>
            <button
              type="button"
              onClick={() => onRate(true)}
              className={`flex-1 whitespace-nowrap rounded-full border px-3 py-3.5 text-xs uppercase tracking-[0.12em] transition ${
                rating === true
                  ? 'border-[#d7dfca] bg-[#d7dfca] text-[#123d2d]'
                  : 'border-[#cbd4c3]/50 text-[#f3efe0] hover:bg-white/10'
              }`}
            >
              I know it
            </button>
          </>
        )}
      </div>
    </section>
  )
}

function StudyFeed({ title, words, book = null, onRecord, onClose }) {
  const scrollerRef = useRef(null)
  const [current, setCurrent] = useState(0)
  const [revealed, setRevealed] = useState(() => new Set())
  const [ratings, setRatings] = useState({})

  const knownCount = Object.values(ratings).filter(Boolean).length
  const learningCount = Object.values(ratings).filter((value) => !value).length

  function scrollToCard(index) {
    const scroller = scrollerRef.current
    if (!scroller) return
    // Cards can be taller than the screen, so use each card's real position.
    const card = scroller.children[index]
    if (card) scroller.scrollTo({ top: card.offsetTop, behavior: 'smooth' })
  }

  function reveal(id) {
    setRevealed((currentSet) => new Set(currentSet).add(id))
  }

  function rate(index, remembered) {
    const word = words[index]
    // Count each card once per session; changing your mind replaces the answer.
    if (ratings[word.id] !== remembered) {
      onRecord(word.id, remembered)
    }
    setRatings((currentRatings) => ({ ...currentRatings, [word.id]: remembered }))
    window.setTimeout(() => scrollToCard(index + 1), 220)
  }

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose()
      const word = words[current]
      if (!word) return
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault()
        reveal(word.id)
      } else if (revealed.has(word.id) && (event.key === '1' || event.key === 'ArrowLeft')) {
        rate(current, false)
      } else if (revealed.has(word.id) && (event.key === '2' || event.key === 'ArrowRight')) {
        rate(current, true)
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })

  function handleScroll(event) {
    const { scrollTop, clientHeight, children } = event.currentTarget
    const middle = scrollTop + clientHeight / 2
    let index = 0
    while (index + 1 < children.length && children[index + 1].offsetTop <= middle) {
      index += 1
    }
    setCurrent(index)
  }

  const finished = current >= words.length

  return (
    <div className="fixed inset-0 z-50 bg-[#123d2d] text-[#f3efe0]" role="dialog" aria-modal="true" aria-label={title}>
      <div className="pointer-events-none absolute -right-32 top-[-10%] h-80 w-[110%] rotate-[-14deg] rounded-[50%] border-2 border-[#b8c5ae]/20" />

      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 bg-gradient-to-b from-[#123d2d] via-[#123d2d]/90 to-transparent px-5 pb-6 pt-[max(1rem,env(safe-area-inset-top))] sm:px-10">
        <div className="min-w-0">
          <p className="truncate text-[0.58rem] uppercase tracking-[0.32em] text-[#9fb39f]">
            {title}
          </p>
          <p className="mt-1 font-serif text-lg">
            {finished ? 'Complete' : `${current + 1} / ${words.length}`}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-[#cbd4c3]/50 px-4 py-2 text-xs uppercase tracking-[0.18em] transition hover:bg-white/10"
        >
          Close
        </button>
      </div>

      <div className="absolute inset-x-0 top-0 z-10 h-0.5 bg-white/10">
        <div
          className="h-full bg-[#d7dfca] transition-[width] duration-300"
          style={{ width: `${(Math.min(current, words.length) / Math.max(words.length, 1)) * 100}%` }}
        />
      </div>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="relative mx-auto h-full max-w-2xl snap-y snap-mandatory overflow-y-auto overscroll-contain [scrollbar-width:none]"
      >
        {words.map((word, index) => (
          <StudyCard
            key={word.id}
            word={word}
            book={book}
            revealed={revealed.has(word.id)}
            rating={ratings[word.id]}
            onReveal={() => reveal(word.id)}
            onRate={(remembered) => rate(index, remembered)}
          />
        ))}

        <section className="flex h-full snap-start snap-always flex-col items-center justify-center px-6 text-center">
          <p className="mb-6 text-[0.6rem] uppercase tracking-[0.38em] text-[#9fb39f]">
            Session complete
          </p>
          <h2 className="font-serif text-5xl tracking-[-0.04em]">Well read.</h2>
          <p className="mt-6 max-w-xs text-sm leading-6 text-[#cbd4c3]">
            {knownCount} known · {learningCount} still learning
            {words.length - knownCount - learningCount > 0 &&
              ` · ${words.length - knownCount - learningCount} skipped`}
          </p>
          <div className="mt-10 flex gap-3">
            <button
              type="button"
              onClick={() => scrollToCard(0)}
              className="rounded-full border border-[#cbd4c3]/50 px-5 py-3 text-xs uppercase tracking-[0.18em] transition hover:bg-white/10"
            >
              Back to top
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#f3efe0] px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#123d2d] transition hover:bg-white"
            >
              Done
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default StudyFeed
