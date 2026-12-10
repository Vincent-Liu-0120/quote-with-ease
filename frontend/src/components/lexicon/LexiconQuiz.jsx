import { useState } from 'react'
import { LEXICON_WORDS } from '../../data/lexicon'
import Passages from './Passages'
import { isDue, shuffle, wordPattern } from '../../lexicon/progress'

const QUESTION_COUNT = 10

const QUESTION_TYPES = ['passage', 'word', 'definition']

function blankPassage(answer, book) {
  const source = answer.sources.find(
    (item) =>
      (book === null || item.book === book) &&
      wordPattern(answer, { headwordOnly: true }).test(item.passage)
  )
  if (!source) return null

  return {
    ...source,
    passage: source.passage.replace(wordPattern(answer), '_____'),
  }
}

function buildQuiz(words, progress, book) {
  // Prefer words that are due, then fill with the rest.
  const due = shuffle(words.filter((word) => isDue(progress[word.id])))
  const later = shuffle(words.filter((word) => !isDue(progress[word.id])))
  const picked = [...due, ...later].slice(0, QUESTION_COUNT)
  const pool = words.length >= 4 ? words : LEXICON_WORDS

  return picked.map((answer, index) => {
    const distractors = shuffle(
      pool.filter((word) => word.id !== answer.id)
    ).slice(0, 3)
    let type = QUESTION_TYPES[index % QUESTION_TYPES.length]
    const blank = type === 'passage' ? blankPassage(answer, book) : null
    if (type === 'passage' && !blank) type = 'word'

    return {
      answer,
      // passage: fill the blank · word: which word means… · definition: what does … mean
      type,
      blank,
      options: shuffle([answer, ...distractors]),
    }
  })
}

function QuizRound({ words, book, progress, onRecord, onRestart }) {
  const [questions] = useState(() => buildQuiz(words, progress, book))
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState(null)
  const [score, setScore] = useState(0)

  if (index >= questions.length) {
    return (
      <div className="rounded-[1.25rem] border border-[#d1d5ca] bg-[#fffaf0] px-6 py-14 text-center sm:px-10">
        <p className="mb-4 text-[0.6rem] uppercase tracking-[0.38em] text-[#71816f]">
          Quiz complete
        </p>
        <p className="font-serif text-6xl tracking-[-0.04em] text-[#26352c]">
          {score} / {questions.length}
        </p>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-[#687366]">
          Missed words return to your review list. Correct answers move
          forward in the review schedule.
        </p>
        <button
          type="button"
          onClick={onRestart}
          className="mt-8 rounded-full bg-[#26352c] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#f3efe0] transition hover:bg-[#123d2d]"
        >
          New quiz
        </button>
      </div>
    )
  }

  const question = questions[index]
  const answered = choice !== null

  function choose(option) {
    if (answered) return
    const correct = option.id === question.answer.id
    setChoice(option.id)
    if (correct) setScore((value) => value + 1)
    onRecord(question.answer.id, correct)
  }

  function next() {
    setChoice(null)
    setIndex((value) => value + 1)
  }

  return (
    <div className="rounded-[1.25rem] border border-[#d1d5ca] bg-[#fffaf0] p-5 sm:p-8">
      <div className="mb-8 flex items-center justify-between text-[0.6rem] uppercase tracking-[0.32em] text-[#71816f]">
        <span>Question {index + 1} / {questions.length}</span>
        <span>Score {score}</span>
      </div>

      {question.type === 'passage' && (
        <>
          <p className="mb-3 text-[0.6rem] uppercase tracking-[0.32em] text-[#71816f]">
            Which word completes the passage
          </p>
          <blockquote className="border-l-2 border-[#8da995] pl-4 font-serif text-xl italic leading-relaxed text-[#26352c] sm:text-2xl">
            {question.blank.passage}
          </blockquote>
          <p className="mt-3 text-xs text-[#899487]">{question.blank.ref}</p>
        </>
      )}

      {question.type === 'word' && (
        <>
          <p className="mb-3 text-[0.6rem] uppercase tracking-[0.32em] text-[#71816f]">
            Which word means
          </p>
          <p className="font-serif text-2xl leading-snug text-[#26352c] sm:text-3xl">
            {question.answer.definition}
          </p>
        </>
      )}

      {question.type === 'definition' && (
        <>
          <p className="mb-3 text-[0.6rem] uppercase tracking-[0.32em] text-[#71816f]">
            What does this mean
          </p>
          <p className="font-serif text-4xl tracking-[-0.03em] text-[#26352c] sm:text-5xl">
            {question.answer.word}
          </p>
          <p className="mt-2 font-serif italic text-[#687366]">
            {question.answer.partOfSpeech}
          </p>
        </>
      )}

      <div className="mt-8 grid gap-3">
        {question.options.map((option) => {
          const isAnswer = option.id === question.answer.id
          const isChosen = option.id === choice
          let tone = 'border-[#d1d5ca] bg-white/60 text-[#26352c] hover:border-[#52705d]'
          if (answered && isAnswer) tone = 'border-[#52705d] bg-[#dfe7d8] text-[#123d2d]'
          else if (answered && isChosen) tone = 'border-[#c58d7b] bg-[#f8e9df] text-[#8b493b]'
          else if (answered) tone = 'border-[#e0ded4] bg-transparent text-[#9aa197]'

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => choose(option)}
              disabled={answered}
              className={`rounded-2xl border px-5 py-4 text-left transition ${tone}`}
            >
              {question.type !== 'definition' ? (
                <span className="font-serif text-xl">{option.word}</span>
              ) : (
                <span className="text-sm leading-6">{option.definition}</span>
              )}
            </button>
          )
        })}
      </div>

      {answered && (
        <div className="mt-8 border-t border-[#e0ded4] pt-6">
          <p className="mb-4 font-serif text-2xl text-[#26352c]">
            {question.answer.word}
            <span className="ml-2 text-base italic text-[#687366]">{question.answer.definition}</span>
          </p>
          <Passages word={question.answer} book={book} />
          <button
            type="button"
            onClick={next}
            className="mt-6 w-full rounded-full bg-[#26352c] px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#f3efe0] transition hover:bg-[#123d2d] sm:w-auto"
          >
            {index + 1 === questions.length ? 'See results' : 'Next question'}
          </button>
        </div>
      )}
    </div>
  )
}

function LexiconQuiz({ words, book, progress, onRecord }) {
  const [round, setRound] = useState(0)

  if (words.length === 0) {
    return <p className="py-10 text-center text-sm text-[#687366]">No words in this category.</p>
  }

  return (
    <QuizRound
      key={round}
      words={words}
      book={book}
      progress={progress}
      onRecord={onRecord}
      onRestart={() => setRound((value) => value + 1)}
    />
  )
}

export default LexiconQuiz
