function TagFilter({ tags, selectedTag, onSelectTag }) {
  return (
    <div className="flex flex-wrap gap-2 lg:justify-end">
      <button
        type="button"
        onClick={() => onSelectTag(null)}
        className={
          selectedTag === null
            ?             'rounded-full bg-[#26352c] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#f3efe0]'
            : 'rounded-full bg-[#e4dfd3] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#687366] transition hover:bg-[#d8d1c1]'
        }
      >
        All
      </button>

      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => onSelectTag(tag)}
          className={
            selectedTag === tag
              ? 'rounded-full bg-[#26352c] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#f3efe0]'
              : 'rounded-full bg-[#e4dfd3] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#687366] transition hover:bg-[#d8d1c1]'
          }
        >
          {tag}
        </button>
      ))}
    </div>
  )
}

export default TagFilter