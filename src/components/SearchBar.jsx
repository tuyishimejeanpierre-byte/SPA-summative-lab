function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="mb-4">
      <input
      className="form-control"
        type="text"
        placeholder="Search Projects"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;