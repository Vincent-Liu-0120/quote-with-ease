import {
  getQuotes,
  deleteQuote,
} from './api/quotes'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import QuoteList from './components/QuoteList'
import QuoteForm from './components/QuoteForm'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import TagFilter from './components/TagFilter'
import ReadingView from './components/ReadingView'
import Lexicon from './components/lexicon/Lexicon'

function getViewFromHash() {
  return window.location.hash === '#lexicon' ? 'lexicon' : 'library'
}

function App() {

  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingQuote, setEditingQuote] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState(null)
  const [selectedQuoteIndex, setSelectedQuoteIndex] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [view, setView] = useState(getViewFromHash)

  useEffect(() => {
    function handleHashChange() {
      setView(getViewFromHash())
    }

    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('popstate', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('popstate', handleHashChange)
    }
  }, [])

  function handleNavigate(target) {
    // The hash keeps the Lexicon bookmarkable and the back button working.
    if (window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`)
    }
    setView(target)
    window.requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  function handleQuoteCreated(newQuote) {
    // Add the newly created quote to the beginning of the current quote list.
    // `current` is the latest state value provided by React.
    // `[newQuote, ...current]` creates a new array instead of modifying
    // the existing array directly.
    setQuotes((current) => [newQuote, ...current])
  }

  async function handleDeleteQuote(id) {
    try {
      // The API layer handles DELETE /api/quotes/:id.
      await deleteQuote(id)

      // Remove the deleted quote from React state.
      setQuotes((current) =>
        current.filter((quote) => quote._id !== id)
      )
    } catch (error) {
      setError(error.message)
    }
  }

  function handleEditQuote(quote) {
    // Store the quote we're currently editing.
    // QuoteForm will use this object to populate its fields.
    setEditingQuote(quote)

    // Open the form.
    setShowForm(true)
  }

  function handleAddQuote() {
    // Make sure the form starts in "Add Quote" mode.
    setEditingQuote(null)

    // Open the form.
    setShowForm(true)
  }

  function handleQuoteUpdated(updatedQuote) {
    // Replace the old quote with the updated quote.
    setQuotes((current) =>
      current.map((quote) =>
        quote._id === updatedQuote._id
          ? updatedQuote
          : quote
      )
    )

    // Exit edit mode.
    setEditingQuote(null)
  }

  function handlePreviewQuote(quote) {
    const index = filteredQuotes.findIndex(
      (item) => item._id === quote._id
    )

    setSelectedQuoteIndex(index)
  }

  const availableTags = [
    ...new Set(
      quotes.flatMap((quote) => quote.tags || [])
    ),
  ].sort()

  const suggestedTags = [
    ...new Set([
      ...availableTags,
      'philosophy',
      'literature',
      'wisdom',
      'life',
      'knowledge',
      'inspiration',
      'reading',
      'reflection',
    ]),
  ].sort()

  const filteredQuotes = quotes.filter((quote) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      quote.text.toLowerCase().includes(search) ||
      quote.author.toLowerCase().includes(search) ||
      quote.book?.toLowerCase().includes(search) ||
      quote.tags?.some((tag) =>
        tag.toLowerCase().includes(search)
      )

    const matchesTag =
      selectedTag === null ||
      quote.tags?.includes(selectedTag)

    return matchesSearch && matchesTag
  })

  useEffect(() => {
    async function fetchQuotes() {
      try {
        // The API layer handles the actual HTTP request.
        const data = await getQuotes()

        setQuotes(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchQuotes()
  }, [])

  return (
    <main className="min-h-screen scroll-smooth bg-[#d8d1c1] px-0 py-0 text-[#26352c] sm:px-5 sm:py-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-none bg-[#f5f1e7] shadow-[0_24px_70px_rgba(34,59,45,.16)] sm:rounded-[2rem] sm:border border-[#b8c0b2]">

        <Navbar
          view={view}
          onNavigate={handleNavigate}
          onAddQuote={handleAddQuote}
        />

        {view === 'lexicon' ? (
          <Lexicon />
        ) : (
        <>
        <Header />

        <section id="library" className="relative bg-[#f5f1e7] px-5 py-14 sm:px-10 sm:py-20">
          <div className="pointer-events-none absolute right-8 top-10 hidden h-24 w-24 rounded-full border border-[#9eaa99]/50 sm:block" />
          <div className="relative mx-auto max-w-5xl">
            <div className="mb-10 flex flex-col gap-6 border-b border-[#bdc5b8] pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-4 text-[0.62rem] uppercase tracking-[0.42em] text-[#71816f]">
                  The collection
                </p>
                <h2 className="font-serif text-4xl font-normal tracking-[-0.04em] text-[#26352c] sm:text-6xl">
                  Words worth keeping.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-[#687366]">
                  A growing field of passages, ideas, and quiet discoveries.
                </p>
              </div>
              <p className="text-[0.62rem] uppercase tracking-[0.32em] text-[#71816f]">
                {String(filteredQuotes.length).padStart(2, '0')} entries
              </p>
            </div>

            <div className="mb-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
              <TagFilter
                tags={availableTags}
                selectedTag={selectedTag}
                onSelectTag={setSelectedTag}
              />
            </div>

            {loading && (
              <p className="border-y border-[#bdc5b8] py-10 text-center font-serif text-2xl text-[#687366]">
                Gathering your library...
              </p>
            )}

            {error && (
              <p className="border border-[#c58d7b] bg-[#f8e9df] px-5 py-4 text-sm text-[#8b493b]">
                {error}
              </p>
            )}

            {!loading && !error && (
              <QuoteList
                quotes={filteredQuotes}
                onEdit={handleEditQuote}
                onDelete={handleDeleteQuote}
                onPreview={handlePreviewQuote}
              />
            )}
          </div>
        </section>
        </>
        )}

      </div>

      {showForm && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 px-3 py-4 sm:px-4 sm:py-8">
            <div className="mx-auto max-w-2xl">
              <QuoteForm
                editingQuote={editingQuote}
                onQuoteCreated={(quote) => {
                  handleQuoteCreated(quote)
                  setShowForm(false)
                }}
                onQuoteUpdated={(quote) => {
                  handleQuoteUpdated(quote)
                  setShowForm(false)
                }}
                onCancelEdit={() => {
                  setEditingQuote(null)
                  setShowForm(false)
                }}
                suggestedTags={suggestedTags}
              />
            </div>
          </div>
      )}

      <ReadingView
        quotes={filteredQuotes}
        initialIndex={selectedQuoteIndex}
        onClose={() => setSelectedQuoteIndex(null)}
        onEdit={(quote) => {
          setSelectedQuoteIndex(null)
          handleEditQuote(quote)
        }}
      />
    </main>
  )
}

export default App