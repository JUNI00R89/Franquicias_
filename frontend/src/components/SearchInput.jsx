export default function SearchInput({ label, value, onChange }) {
  return (
    <input
      className="search"
      type="search"
      aria-label={label}
      placeholder={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
