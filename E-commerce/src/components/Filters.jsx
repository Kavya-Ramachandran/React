import React from "react";

function Filters({
  categories,
  selectedCategory,
  onCategoryChange,
  maxPrice,
  maxPriceFilter,
  onPriceChange,
  search,
  onSearchChange,
}) {
  return (
    <div className="filters">
      <div className="filter-category">
        <label>Category: </label>
        <select value={selectedCategory} onChange={onCategoryChange}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-price">
        <label>Max Price: </label>
        <input
          type="range"
          min="0"
          max={maxPrice}
          value={maxPriceFilter}
          onChange={onPriceChange}
        />
        <span>${maxPriceFilter}</span>
      </div>

      <div className="filter-search">
        <label>Search: </label>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={onSearchChange}
        />
      </div>
    </div>
  );
}

export default Filters;
