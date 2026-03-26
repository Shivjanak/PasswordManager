export default function SearchBar({ setSearch }) {
  return (
    <input
      placeholder="Search..."
      className="w-full p-2 border mb-4"
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}