import { API } from "../constants/api";

export const fetchAllProductsService = async () => {
  try {
    const response = await fetch(API.PRODUCTS);
    const data = await response.json();
    console.log(data,"products");
    
    return data.products || [];
} catch (error) {
    console.error('Fetch Products Error:', error);
    return [];
}
};

export const getMaxPrice = (products) => {
  return products.length ? Math.max(...products.map(p => p.price)) : 0;
};
export const getCategories = (products) => {
  return ["all", ...new Set(products.map(p => p.category))];
};

export const filterProducts = (products, category, maxPrice, search) => {
  return products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      p.price <= maxPrice &&
      p.title.toLowerCase().includes(search.toLowerCase())
  );
};


export const paginateProducts = (filteredProducts = [], currentPage, productsPerPage) => {
  const startIndex = (currentPage - 1) * productsPerPage;
  return filteredProducts.slice(startIndex, startIndex + productsPerPage);
};


