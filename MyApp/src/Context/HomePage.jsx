import React, { useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { CartContext } from './cart';
import { Link } from 'react-router-dom';
import './homepage.css'

export function HomePage() {
    const { fetchAllProducts, products, addToCart } = useContext(CartContext);

    const [selectedCategory, setSelectedCategory] = useState('all');
    const [maxPriceFilter, setMaxPriceFilter] = useState(0);

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 10;

    useEffect(() => {
        fetchAllProducts();
    }, []);

    useEffect(() => {
        if (products?.length) {
            const maxPrice = Math.max(...products.map(p => p.price));
            setMaxPriceFilter(maxPrice);
        }
    }, [products]);

    const categories = useMemo(() => {
        return ['all', ...new Set(products?.map(p => p.category))];
    }, [products]);

    const filteredProducts = useMemo(() => {
        return products?.filter(p =>
            (selectedCategory === 'all' || p.category === selectedCategory) &&
            p.price <= maxPriceFilter
        ) || [];
    }, [products, selectedCategory, maxPriceFilter]);

    const currentProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * productsPerPage;
        return filteredProducts.slice(startIndex, startIndex + productsPerPage);
    }, [filteredProducts, currentPage]);

    const handleCategoryChange = useCallback((e) => {
        setSelectedCategory(e.target.value);
        setCurrentPage(1);
    }, []);

    const handlePriceChange = useCallback((e) => {
        setMaxPriceFilter(Number(e.target.value));
        setCurrentPage(1);
    }, []);

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    if (!products?.length) return <p>Loading products</p>;

    return (
        <div>
            <div className="filters">
                <select value={selectedCategory} onChange={handleCategoryChange}>
                    {categories.map(category => <option key={category} value={category}>{category}</option>)}
                </select>

                <input
                    type="range"
                    min="0"
                    max={Math.max(...products.map(p => p.price))}
                    value={maxPriceFilter}
                    onChange={handlePriceChange}
                />
                <span>Max Price: ${maxPriceFilter}</span>
            </div>

            <div className="products-grid">
                {currentProducts.map(p => (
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
                        className={currentPage === i + 1 ? 'active' : ''}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
        </div>
    );
}
