import QuoteCard from './QuoteCard'

function QuoteList({ 
    quotes,
    onEdit,
    onDelete,
    onPreview
}) {
  if (quotes.length === 0) {
    return (
      <div className="border-y border-[#bdc5b8] py-16 text-center">
        <p className="font-serif text-3xl text-[#687366]">Nothing here yet.</p>
        <p className="mt-2 text-sm text-[#899487]">Try another search or add a new passage.</p>
      </div>
    )
  }

  return (
    <section className="grid gap-5 md:grid-cols-2">
      {quotes.map((quote) => (
        <QuoteCard
          key={quote._id}
          quote={quote}
          onEdit={onEdit}
          onDelete={onDelete}
          onPreview={onPreview}
        />
      ))}
    </section>
  )
}

export default QuoteList