import ShareButton from './ShareButton'

function QuoteCard({ 
    quote,
    onEdit,
    onDelete,
    onPreview
}) {
  const cardStyle = {
    color: quote.fontColor || '#292722',
    ...(quote.authorBackground && {
      backgroundImage: `linear-gradient(135deg, rgba(255,255,255,.96), rgba(255,255,255,.78)), url("${quote.authorBackground}")`,
      backgroundPosition: 'center',
      backgroundSize: 'cover',
    }),
  }

  return (
    <article
      className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[1.25rem] border border-[#d1d5ca] bg-[#fffaf0] p-5 shadow-[0_10px_30px_rgba(34,59,45,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(34,59,45,.12)] sm:p-7"
      style={cardStyle}
    >
        
        <span className="mb-8 text-[0.58rem] uppercase tracking-[0.32em] text-[#71816f]">
          Passage
        </span>
        <button
            type="button"
            onClick={() => onPreview(quote)}
            className="w-full text-left"
        >
            <p className="break-words font-serif text-xl leading-[1.35] tracking-[-0.02em] text-[#26352c] transition group-hover:text-[#52705d] sm:text-2xl">
                {quote.text}
            </p>
        </button>

        <div className="mt-auto pt-10">
            <div className="mb-4 h-px w-10 bg-[#8da995]" />
            <p className="font-serif text-lg">
                {quote.author}
            </p>

            {quote.book && (
                <p className="mt-2 break-words text-xs uppercase leading-5 tracking-[0.12em] text-[#71816f]">
                {quote.book}

                {quote.part && ` · ${quote.part}`}
                {quote.chapter && ` · Chapter ${quote.chapter}`}
                {quote.section && ` · Section ${quote.section}`}
                {quote.page && ` · p. ${quote.page}`}
                </p>
            )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#e0ded4] pt-4">
            <button
                onClick={() => onEdit(quote)}
                className="text-xs uppercase tracking-[0.16em] text-[#687366] transition hover:text-[#26352c]"
            >
            Edit
            </button>

            <ShareButton quote={quote} />

            <button
                onClick={() => onDelete(quote._id)}
                className="text-xs uppercase tracking-[0.16em] text-[#a15b4e] transition hover:text-[#7e3e35]"
            >
            Delete
            </button>
        </div>
    </article>
  )
}

export default QuoteCard