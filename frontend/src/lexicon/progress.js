import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'quote-with-ease:lexicon-progress'
const DAY = 24 * 60 * 60 * 1000

// Days until the next review after 0–5 successful recalls in a row.
export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30]
export const MASTERED_LEVEL = INTERVAL_DAYS.length - 1

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return saved && typeof saved === 'object' && !Array.isArray(saved)
      ? saved
      : {}
  } catch {
    return {}
  }
}

export function recordRecall(progress, id, remembered, now = Date.now()) {
  const entry = progress[id] || { level: 0, reviews: 0, lapses: 0 }
  const level = remembered
    ? Math.min(entry.level + 1, MASTERED_LEVEL)
    : 0

  return {
    ...progress,
    [id]: {
      level,
      due: now + INTERVAL_DAYS[level] * DAY,
      reviews: entry.reviews + 1,
      lapses: remembered ? entry.lapses : entry.lapses + 1,
      lastReviewed: now,
    },
  }
}

// new: never studied · learning: marked unfamiliar · due: scheduled review
// has arrived · scheduled: waiting for its next review · mastered: 5 recalls
export function getWordStatus(entry, now = Date.now()) {
  if (!entry) return 'new'
  if (entry.level === 0) return 'learning'
  if (entry.due <= now) return 'due'
  if (entry.level >= MASTERED_LEVEL) return 'mastered'
  return 'scheduled'
}

export function isDue(entry, now = Date.now()) {
  return !entry || entry.due <= now
}

export function formatNextReview(entry, now = Date.now()) {
  if (!entry || entry.due <= now) return 'Now'
  const days = Math.ceil((entry.due - now) / DAY)
  return days === 1 ? 'Tomorrow' : `In ${days} days`
}

function isValidProgress(data) {
  return (
    data &&
    typeof data === 'object' &&
    !Array.isArray(data) &&
    Object.values(data).every(
      (entry) =>
        entry &&
        Number.isInteger(entry.level) &&
        entry.level >= 0 &&
        entry.level <= MASTERED_LEVEL &&
        Number.isFinite(entry.due)
    )
  )
}

export function useLexiconProgress() {
  const [progress, setProgress] = useState(readProgress)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Storage may be full or disabled; progress stays in memory.
    }
  }, [progress])

  const record = useCallback((id, remembered) => {
    setProgress((current) => recordRecall(current, id, remembered))
  }, [])

  const exportProgress = useCallback(() => {
    const blob = new Blob(
      [JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), progress }, null, 2)],
      { type: 'application/json' }
    )
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `lexicon-progress-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }, [progress])

  const importProgress = useCallback(async (file) => {
    const data = JSON.parse(await file.text())
    const imported = data?.progress ?? data

    if (!isValidProgress(imported)) {
      throw new Error('This file is not a valid Lexicon progress export.')
    }

    setProgress(imported)
    return Object.keys(imported).length
  }, [])

  const reset = useCallback(() => setProgress({}), [])

  return { progress, record, exportProgress, importProgress, reset }
}

export function speak(text) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-GB'
  utterance.rate = 0.9
  window.speechSynthesis.speak(utterance)
}

export const canSpeak =
  typeof window !== 'undefined' && 'speechSynthesis' in window

export function shuffle(items) {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[swap]] = [copy[swap], copy[index]]
  }
  return copy
}

// Matches the word and its listed forms inside a passage.
export function wordPattern(word, { headwordOnly = false } = {}) {
  const terms = headwordOnly ? [word.word] : [word.word, ...word.forms]
  const escaped = terms
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((first, second) => second.length - first.length)
  return new RegExp(`(?<![A-Za-z-])(${escaped.join('|')})(?![A-Za-z])`, 'gi')
}
