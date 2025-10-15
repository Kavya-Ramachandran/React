export const PRODUCT_DETAILS_CONFIG = [
  { label: "Price", key: "price", format: (value) => `$${value}` },
  { label: "Discount", key: "discountPercentage", format: (value) => `${value}%` },
  { label: "Rating", key: "rating" },
  { label: "Stock", key: "stock" },
  { label: "Description", key: "description" },
  { label: "Category", key: "category" }
];
