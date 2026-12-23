
import type { Product, CategoryName } from "./data/catalog";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/api/products`);

  if (!response.ok) {
    throw new Error("Failed to load products");
  }

  const data = await response.json();

  return data.products.map((item: any): Product => ({
    id: item._id,
    name: item.name,
    category: (
      ["Fashion", "Electronics", "Beauty", "Home & Living", "Accessories", "Footwear"]
        .includes(item.category)
        ? item.category
        : "Accessories"
    ) as CategoryName,
    price: item.price,
    rating: 4.5,
    reviews: 0,
    image: item.image || "https://placehold.co/400x400",
    alt: item.name,
    description: item.description,
    variants: ["Standard"],
    details: [`Available stock: ${item.stock}`],
  }));
}
