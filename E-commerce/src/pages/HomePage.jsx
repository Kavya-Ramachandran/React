import React, {useContext,useEffect,useState,useMemo,useCallback,useDeferredValue} from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import {fetchAllProductsService,filterProducts,paginateProducts,getMaxPrice,getCategories} from "../services/productService";
import "../assets/styles/homepage.css";

export function HomePage() {
  const { products, setProducts } = useContext(CartContext);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPriceFilter, setMaxPriceFilter] = useState(0);
  const [search, setSearch] = useState("");

  const searchFilter = useDeferredValue(search);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 20;

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchAllProductsService();
      setProducts(data);
      setMaxPriceFilter(getMaxPrice(data));
    };
    loadProducts();
  }, [setProducts]);

  const categories = useMemo(() => {
    return getCategories(products);
  }, [products]);

  const filteredProducts = useMemo(() => {
    return filterProducts(products, selectedCategory, maxPriceFilter, searchFilter);
  }, [products, selectedCategory, maxPriceFilter, searchFilter]);

  const currentProducts = useMemo(() => {
    return paginateProducts(filteredProducts, currentPage, productsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts?.length / productsPerPage);

  const handleCategoryChange = useCallback((e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  }, []);

  const handlePriceChange = useCallback((e) => {
    setMaxPriceFilter(Number(e.target.value));
    setCurrentPage(1);
  }, []);

  if (!products || products.length === 0) return <p>Loading products...</p>;

  return (
    <div>
      <div className="filters">
        <select value={selectedCategory} onChange={handleCategoryChange}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <div>
          <input
            type="range"
            min="0"
            max={getMaxPrice(products)}
            value={maxPriceFilter}
            onChange={handlePriceChange}
          />
          <span>Max Price: ${maxPriceFilter}</span>
        </div>

        <div>
          <label>Search: </label>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="products-grid">
        {currentProducts.map((p) => (
          <div key={p.id} className="products-card">
            <Link to={`/product/${p.id}`}>
              <img src={p.thumbnail} alt={p.title} />
            </Link>
            <h3>{p.title}</h3>
            <p>${p.price.toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
