function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-lg text-[#71816f]">
        /
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search quotes, authors, or books..."
        className="w-full rounded-full border border-[#bdc5b8] bg-[#ebe7dc] py-4 pl-11 pr-5 text-sm text-[#26352c] outline-none transition placeholder:text-[#899487] focus:border-[#52705d] focus:bg-white"
      />
    </div>
  )
}

export default SearchBar