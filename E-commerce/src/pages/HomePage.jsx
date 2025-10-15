import React, {useContext, useEffect, useState, useMemo, useCallback, useDeferredValue} from "react";
import { CartContext } from "../context/CartContext";

import Filters from "../components/Filters";
import ProductGrid from "../components/ProductsGrid";
import Pagination from "../components/Pagination";

import {
  fetchAllProductsService,
  filterProducts,
  paginateProducts,
  getMaxPrice,
  getCategories
} from "../services/productService";

import "../assets/styles/homepage.css";

export default function HomePage() {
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

  const categories = useMemo(() => getCategories(products), [products]);
  const filteredProducts = useMemo(
    () => filterProducts(products, selectedCategory, maxPriceFilter, searchFilter),
    [products, selectedCategory, maxPriceFilter, searchFilter]
  );
  const currentProducts = useMemo(
    () => paginateProducts(filteredProducts, currentPage, productsPerPage),
    [filteredProducts, currentPage]
  );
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
      <Filters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        maxPrice={getMaxPrice(products)}
        maxPriceFilter={maxPriceFilter}
        onPriceChange={handlePriceChange}
        search={search}
        onSearchChange={(e) => setSearch(e.target.value)}
      />

      <ProductGrid products={currentProducts} />

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
