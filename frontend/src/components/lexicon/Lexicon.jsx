import { useRef, useState } from 'react'
import { LEXICON_BOOKS, LEXICON_CATEGORIES, LEXICON_WORDS } from '../../data/lexicon'
import {
  INTERVAL_DAYS,
  MASTERED_LEVEL,
  getWordStatus,
  isDue,
  shuffle,
  useLexiconProgress,
} from '../../lexicon/progress'
import LexiconQuiz from './LexiconQuiz'
import StudyFeed from './StudyFeed'
import WordLibrary from './WordLibrary'

const MODES = [
  { id: 'study', label: 'Study' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'library', label: 'Word library' },
]

const SCHEDULE_LABELS = [
  'Unfamiliar',
  'First recall',
  'Second recall',
  'Third recall',
  'Fourth recall',
  'Fifth recall',
]

function chipClass(active) {
  return active
    ? 'shrink-0 rounded-full bg-[#26352c] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#f3efe0]'
    : 'shrink-0 rounded-full bg-[#e4dfd3] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#687366] transition hover:bg-[#d8d1c1]'
}

function Lexicon() {
  const { progress, record, exportProgress, importProgress, reset } =
    useLexiconProgress()
  const [mode, setMode] = useState('study')
  const [category, setCategory] = useState(null)
  const [book, setBook] = useState(null)
  const [feed, setFeed] = useState(null)
  const [message, setMessage] = useState(null)
  const fileInputRef = useRef(null)

  const words = LEXICON_WORDS.filter(
    (word) =>
      (category === null || word.category === category) &&
      (book === null || word.sources.some((source) => source.book === book))
  )
  const categoryLabel =
    LEXICON_CATEGORIES.find(({ id }) => id === category)?.label ?? 'All categories'
  const bookLabel = LEXICON_BOOKS.find(({ id }) => id === book)?.label
  const selectionLabel = bookLabel ? `${bookLabel} · ${categoryLabel}` : categoryLabel

  const statuses = LEXICON_WORDS.map((word) => getWordStatus(progress[word.id]))
  const stats = {
    studied: statuses.filter((status) => status !== 'new').length,
    due: LEXICON_WORDS.filter((word) => {
      const entry = progress[word.id]
      return entry && isDue(entry)
    }).length,
    learning: statuses.filter((status) => status === 'learning').length,
    mastered: LEXICON_WORDS.filter(
      (word) => progress[word.id]?.level >= MASTERED_LEVEL
    ).length,
  }

  // Due first: unfamiliar and scheduled reviews, then words never seen.
  const reviewWords = words.filter((word) => {
    const entry = progress[word.id]
    return entry && isDue(entry)
  })
  const newWords = words.filter((word) => !progress[word.id])
  const unfamiliarWords = words.filter(
    (word) => getWordStatus(progress[word.id]) === 'learning'
  )

  const decks = [
    {
      id: 'today',
      title: 'Today’s study',
      description: 'Due reviews first, then up to 15 new words.',
      build: () => [...shuffle(reviewWords), ...shuffle(newWords).slice(0, 15)],
      count: reviewWords.length + Math.min(newWords.length, 15),
    },
    {
      id: 'unfamiliar',
      title: 'Review unfamiliar',
      description: 'Only the words you marked as still learning.',
      build: () => shuffle(unfamiliarWords),
      count: unfamiliarWords.length,
    },
    {
      id: 'all',
      title: 'Browse everything',
      description: 'Every word in this selection, shuffled.',
      build: () => shuffle(words),
      count: words.length,
    },
  ]

  async function handleImport(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!window.confirm('Replace your current Lexicon progress with this file?')) return

    try {
      const count = await importProgress(file)
      setMessage(`Imported progress for ${count} words.`)
    } catch (error) {
      setMessage(error instanceof SyntaxError ? 'That file is not valid JSON.' : error.message)
    }
  }

  function handleReset() {
    if (window.confirm('Clear all Lexicon progress on this device?')) {
      reset()
      setMessage('Progress cleared.')
    }
  }

  return (
    <section id="lexicon" className="relative bg-[#f5f1e7] px-5 py-12 sm:px-10 sm:py-20">
      <div className="pointer-events-none absolute right-8 top-10 hidden h-24 w-24 rounded-full border border-[#9eaa99]/50 sm:block" />
      <div className="relative mx-auto max-w-5xl">
        <div className="mb-10 border-b border-[#bdc5b8] pb-8">
          <p className="mb-4 text-[0.62rem] uppercase tracking-[0.42em] text-[#71816f]">
            A reader&apos;s companion
          </p>
          <h2 className="font-serif text-5xl font-normal tracking-[-0.04em] text-[#26352c] sm:text-7xl">
            Lexicon
          </h2>
          <p className="mt-3 font-serif text-xl italic text-[#52705d]">
            Human, All Too Human &amp; The Brothers Karamazov
          </p>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[#687366]">
            {LEXICON_WORDS.length} words that recur in the two books, each with
            how often it appears and a real passage where it is used.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#d1d5ca] bg-[#d1d5ca] sm:grid-cols-4">
            {[
              ['Studied', stats.studied],
              ['Due now', stats.due],
              ['Still learning', stats.learning],
              ['Mastered', stats.mastered],
            ].map(([label, value]) => (
              <div key={label} className="bg-[#fffaf0] px-4 py-4">
                <dt className="text-[0.58rem] uppercase tracking-[0.28em] text-[#71816f]">
                  {label}
                </dt>
                <dd className="mt-1 font-serif text-3xl text-[#26352c]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mb-5 flex gap-2 rounded-full bg-[#e4dfd3] p-1">
          {MODES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`flex-1 rounded-full px-3 py-2.5 text-xs uppercase tracking-[0.14em] transition ${
                mode === id ? 'bg-[#26352c] text-[#f3efe0]' : 'text-[#687366] hover:text-[#26352c]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="-mx-5 mb-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" onClick={() => setBook(null)} className={chipClass(book === null)}>
            Both books
          </button>
          {LEXICON_BOOKS.map(({ id, label }) => (
            <button key={id} type="button" onClick={() => setBook(id)} className={chipClass(book === id)}>
              {label}
            </button>
          ))}
        </div>

        <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" onClick={() => setCategory(null)} className={chipClass(category === null)}>
            All
          </button>
          {LEXICON_CATEGORIES.map(({ id, label }) => (
            <button key={id} type="button" onClick={() => setCategory(id)} className={chipClass(category === id)}>
              {label}
            </button>
          ))}
        </div>

        {mode === 'study' && (
          <div className="grid gap-4 md:grid-cols-3">
            {decks.map((deck) => (
              <button
                key={deck.id}
                type="button"
                disabled={deck.count === 0}
                onClick={() =>
                  setFeed({ title: `${deck.title} · ${selectionLabel}`, words: deck.build(), book })
                }
                className="group flex min-h-[190px] flex-col rounded-[1.25rem] border border-[#d1d5ca] bg-[#fffaf0] p-6 text-left shadow-[0_10px_30px_rgba(34,59,45,.06)] transition enabled:hover:-translate-y-1 enabled:hover:shadow-[0_18px_40px_rgba(34,59,45,.12)] disabled:opacity-50"
              >
                <span className="text-[0.58rem] uppercase tracking-[0.32em] text-[#71816f]">
                  {deck.count} {deck.count === 1 ? 'card' : 'cards'}
                </span>
                <span className="mt-5 font-serif text-3xl tracking-[-0.03em] text-[#26352c]">
                  {deck.title}
                </span>
                <span className="mt-3 text-sm leading-6 text-[#687366]">
                  {deck.description}
                </span>
                <span className="mt-auto pt-6 text-xs uppercase tracking-[0.18em] text-[#52705d] group-disabled:text-[#9aa197]">
                  {deck.count === 0 ? 'Nothing here yet' : 'Start scrolling →'}
                </span>
              </button>
            ))}
          </div>
        )}

        {mode === 'quiz' && (
          <LexiconQuiz key={`${category}-${book}`} words={words} book={book} progress={progress} onRecord={record} />
        )}

        {mode === 'library' && (
          <WordLibrary words={words} book={book} progress={progress} onRecord={record} />
        )}

        <div className="mt-14 grid gap-8 border-t border-[#bdc5b8] pt-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="mb-4 text-[0.6rem] uppercase tracking-[0.38em] text-[#71816f]">
              Review schedule
            </p>
            <ol className="flex flex-wrap gap-2">
              {INTERVAL_DAYS.map((days, level) => (
                <li key={level} className="rounded-full border border-[#d1d5ca] px-3 py-1.5 text-xs text-[#687366]">
                  {SCHEDULE_LABELS[level]} →{' '}
                  <span className="text-[#26352c]">
                    {days === 0 ? 'now' : `${days} ${days === 1 ? 'day' : 'days'}`}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="mb-4 text-[0.6rem] uppercase tracking-[0.38em] text-[#71816f]">
              Progress file
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              <button type="button" onClick={exportProgress} className="text-xs uppercase tracking-[0.16em] text-[#687366] transition hover:text-[#26352c]">
                Export
              </button>
              <button type="button" onClick={() => fileInputRef.current?.click()} className="text-xs uppercase tracking-[0.16em] text-[#687366] transition hover:text-[#26352c]">
                Import
              </button>
              <button type="button" onClick={handleReset} className="text-xs uppercase tracking-[0.16em] text-[#a15b4e] transition hover:text-[#7e3e35]">
                Reset
              </button>
              <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={handleImport} className="hidden" />
            </div>
            {message && <p className="mt-3 text-xs text-[#52705d]">{message}</p>}
          </div>
        </div>

        <p className="mt-8 text-xs leading-5 text-[#899487]">
          Counts and passages come from the public-domain translations by
          Helen Zimmern and Paul V. Cohn (Human, All Too Human) and Constance
          Garnett (The Brothers Karamazov). Aphorism (§) and Book numbers match
          the Cambridge edition and other translations; the exact wording of
          your edition may differ. Progress is saved in this browser; use
          Export and Import to move it between devices.
        </p>
      </div>

      {feed && (
        <StudyFeed
          title={feed.title}
          words={feed.words}
          book={feed.book}
          onRecord={record}
          onClose={() => setFeed(null)}
        />
      )}
    </section>
  )
}

export default Lexicon
