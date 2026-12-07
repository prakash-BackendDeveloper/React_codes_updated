import React from "react";

const SearchItem = ({ search, setSearch }) => {
  return (
    <form className="searchForm">
      <input
        id="search"
        type="text"
        placeholder="Search Item"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </form>
  );
};

export default SearchItem;
