import React, { useState } from "react";

export default function SearchBar({ onSearch, defaultValue = "" }) {
  const [input, setInput] = useState(defaultValue); 

  const submit = (e) => {
    e.preventDefault();
    onSearch(input); 
  };

  return (
    <form className="search" onSubmit={submit}>
      <div className="searchRow">
        <input
          className="searchInput"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search city (e.g., Toronto, London, Tokyo)"
          aria-label="City name"
        />
        <button className="searchBtn" type="submit">
          Search
        </button>
      </div>
      <div className="searchHint">
        Tip: use “City, Country code” like <code>Paris, FR</code> for better accuracy.
      </div>
    </form>
  );
}
