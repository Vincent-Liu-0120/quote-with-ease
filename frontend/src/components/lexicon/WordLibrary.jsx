import { useState } from 'react'
import { formatNextReview, getWordStatus } from '../../lexicon/progress'
import Passages from './Passages'
import { SpeakButton } from './StudyFeed'

const statusStyles = {
  new: ['New', 'bg-[#e4dfd3] text-[#687366]'],
  learning: ['Still learning', 'bg-[#f8e9df] text-[#8b493b]'],
  due: ['Due', 'bg-[#efe3c4] text-[#7a5a1e]'],
  scheduled: ['Learning', 'bg-[#dfe7d8] text-[#3d5a47]'],
  mastered: ['Mastered', 'bg-[#26352c] text-[#f3efe0]'],
}

function WordLibrary({ words, book, progress, onRecord }) {
  const [search, setSearch] = useState('')
  const term = search.trim().toLowerCase()
  const results = term
    ? words.filter((word) =>
        [word.word, word.definition, ...word.forms, ...word.sources.map((source) => source.passage)]
          .join(' ')
          .toLowerCase()
          .includes(term)
      )
    : words

  return (
    <div>
      <div className="relative mb-6">
        <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-lg text-[#71816f]">
          /
        </span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search words, definitions, or passages..."
          className="w-full rounded-full border border-[#bdc5b8] bg-[#ebe7dc] py-4 pl-11 pr-5 text-sm text-[#26352c] outline-none transition placeholder:text-[#899487] focus:border-[#52705d] focus:bg-white"
        />
      </div>

      <p className="mb-4 text-[0.6rem] uppercase tracking-[0.32em] text-[#71816f]">
        {results.length} {results.length === 1 ? 'word' : 'words'}
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {results.map((word) => {
          const entry = progress[word.id]
          const status = getWordStatus(entry)
          const [statusLabel, statusClass] = statusStyles[status]

          return (
            <article
              key={word.id}
              className="flex flex-col rounded-[1.25rem] border border-[#d1d5ca] bg-[#fffaf0] p-5 shadow-[0_10px_30px_rgba(34,59,45,.05)] sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="break-words font-serif text-3xl tracking-[-0.03em] text-[#26352c]">
                    {word.word}
                  </h3>
                  <p className="mt-1 font-serif italic text-[#687366]">
                    {word.partOfSpeech}
                  </p>
                </div>
                <SpeakButton word={word.word} className="text-[#52705d]" />
              </div>

              <p className="mt-4 leading-6 text-[#26352c]">{word.definition}</p>
              {word.forms.length > 0 && (
                <p className="mt-3 text-xs uppercase tracking-[0.12em] text-[#71816f]">
                  {[word.word, ...word.forms].join(' · ')}
                </p>
              )}
              <div className="mb-6 mt-5">
                <Passages word={word} book={book} />
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[#e0ded4] pt-4">
                <span className={`rounded-full px-3 py-1 text-[0.62rem] uppercase tracking-[0.16em] ${statusClass}`}>
                  {statusLabel}
                </span>
                {entry && status !== 'learning' && (
                  <span className="text-xs text-[#899487]">
                    Next review: {formatNextReview(entry)}
                  </span>
                )}
                {status !== 'learning' && (
                  <button
                    type="button"
                    onClick={() => onRecord(word.id, false)}
                    className="ml-auto text-xs uppercase tracking-[0.16em] text-[#687366] transition hover:text-[#26352c]"
                  >
                    + Review
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {results.length === 0 && (
        <p className="border-y border-[#bdc5b8] py-10 text-center font-serif text-xl text-[#687366]">
          No words match “{search}”.
        </p>
      )}
    </div>
  )
}

export default WordLibrary
