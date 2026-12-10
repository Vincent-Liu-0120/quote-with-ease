const NAV_ITEMS = [
  { id: 'library', label: 'Library' },
  { id: 'lexicon', label: 'Lexicon' },
]

function Navbar({
  view,
  onNavigate,
  onAddQuote,
}) {
  return (
    <header className="border-b border-[#8da995]/40 bg-[#123d2d] text-[#f3efe0]">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-6">

        <div className="flex items-center gap-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cbd4c3]/50 font-serif text-lg">
            Q
          </span>
          <div>
          <h1 className="font-serif text-2xl font-normal tracking-[-0.03em]">
            Vincent's Quotes
          </h1>

          <p className="text-[0.58rem] uppercase tracking-[0.3em] text-[#cbd4c3]">
            A private library
          </p>
          </div>
        </div>

        <nav className="flex w-full items-center gap-3 sm:w-auto">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={view === id ? 'page' : undefined}
              className={`flex-1 text-left text-[0.68rem] uppercase tracking-[0.24em] transition hover:text-white sm:flex-none ${
                view === id ? 'text-white underline decoration-[#cbd4c3]/60 underline-offset-8' : 'text-[#cbd4c3]'
              }`}
            >
              {label}
            </button>
          ))}

          <button
            onClick={onAddQuote}
            className="flex-1 rounded-full border border-[#cbd4c3]/60 px-5 py-2.5 text-sm text-[#f3efe0] transition hover:bg-[#2b5945] sm:flex-none"
          >
            + Add quote
          </button>
        </nav>

      </div>
    </header>
  )
}

export default Navbar