import React, { useState, useEffect, useMemo, useCallback } from 'react';

const productsData = [
  { id: 1, name: 'Apple', price: 120 },
  { id: 2, name: 'Banana', price: 40 },
  { id: 3, name: 'Orange', price: 80 },
  { id: 4, name: 'Pineapple', price: 150 },
  { id: 5, name: 'Grapes', price: 90 },
];

function ProductList() {
  const [search, setSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    console.log('Component mounted ');
  }, []);

  const toggleSortOrder = useCallback(() => {
    setSortAsc((prev) => !prev);
  }, []);

  const filteredProducts = useMemo(() => {
    console.log('Filtering & sorting...');
    let filtered = productsData.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
    filtered.sort((a, b) =>
      sortAsc ? a.price - b.price : b.price - a.price
    );
    return filtered;
  }, [search, sortAsc]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Product List</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '5px', marginRight: '10px' }}
      />

      <button onClick={toggleSortOrder}>
        Sort by Price: {sortAsc ? 'Ascending' : 'Desc'}
      </button>

      <ul style={{ marginTop: '20px' }}>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            {product.name} - ₹{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
