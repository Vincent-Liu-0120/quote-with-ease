import { LEXICON_BOOKS } from '../../data/lexicon'
import { wordPattern } from '../../lexicon/progress'

const bookLabels = Object.fromEntries(
  LEXICON_BOOKS.map(({ id, label }) => [id, label])
)

const tones = {
  dark: {
    label: 'text-[#9fb39f]',
    passage: 'text-[#e4e8dc]',
    mark: 'text-[#f3efe0] underline decoration-[#9fb39f] underline-offset-4',
    ref: 'text-[#9fb39f]',
    rule: 'border-[#cbd4c3]/30',
  },
  light: {
    label: 'text-[#71816f]',
    passage: 'text-[#3d5a47]',
    mark: 'text-[#123d2d] underline decoration-[#8da995] underline-offset-4',
    ref: 'text-[#899487]',
    rule: 'border-[#8da995]',
  },
}

function Highlighted({ text, word, className }) {
  const pattern = wordPattern(word)
  const parts = text.split(pattern)

  // split() with a capture group puts the matches at odd indexes.
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className={className}>{part}</span>
    ) : (
      part
    )
  )
}

function Passages({ word, book = null, tone = 'light' }) {
  const styles = tones[tone]
  const sources = word.sources.filter(
    (source) => book === null || source.book === book
  )

  return (
    <div className="space-y-5">
      {sources.map((source) => (
        <figure key={source.book} className={`border-l-2 pl-4 ${styles.rule}`}>
          <p className={`mb-2 text-[0.56rem] uppercase tracking-[0.28em] ${styles.label}`}>
            {bookLabels[source.book]} · {source.count}×
          </p>
          <blockquote className={`font-serif text-[1.05rem] italic leading-relaxed ${styles.passage}`}>
            <Highlighted text={source.passage} word={word} className={styles.mark} />
          </blockquote>
          <figcaption className={`mt-2 text-[0.7rem] ${styles.ref}`}>
            {source.ref}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export default Passages
