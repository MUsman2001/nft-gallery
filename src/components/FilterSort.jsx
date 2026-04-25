function FilterSort({ sortOrder, setSortOrder, filterCategory, setFilterCategory, categories }) {
  return (
    <div className="filter-sort-controls">
      <div className="filter-section">
        <label htmlFor="category-filter">Category:</label>
        <select
          id="category-filter"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="sort-section">
        <label htmlFor="sort-order">Sort By:</label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="price-asc">Price (Low to High)</option>
          <option value="price-desc">Price (High to Low)</option>
          <option value="name-asc">Name (A-Z)</option>
        </select>
      </div>
    </div>
  );
}

export default FilterSort;