export default function SearchBar({ query, setQuery }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or category.. :)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}
