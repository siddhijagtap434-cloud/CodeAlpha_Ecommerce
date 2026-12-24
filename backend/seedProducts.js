
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Tailored Cashmere Blazer",
    description: "Elegant tailored cashmere blazer with a refined silhouette and premium finish.",
    price: 245,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
    category: "Fashion",
    stock: 20
  },
  {
    name: "Aurelia Chrono Watch",
    description: "Architectural 38mm timepiece with brushed stainless steel and elegant leather strap.",
    price: 320,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    category: "Accessories",
    stock: 15
  },
  {
    name: "Noir Brass Desk Lamp",
    description: "Minimal brass desk lamp designed for sophisticated modern interiors.",
    price: 165,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    category: "Home & Living",
    stock: 18
  },
  {
    name: "Atelier Canvas & Leather Tote",
    description: "Premium canvas tote finished with elegant leather detailing.",
    price: 188,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    category: "Accessories",
    stock: 25
  },
  {
    name: "Botanical Renewal Serum",
    description: "Lightweight botanical skincare serum for a refreshed and radiant appearance.",
    price: 84,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
    category: "Beauty",
    stock: 30
  },
  {
    name: "Studio ANC Headphones",
    description: "Premium wireless headphones with active noise cancellation and balanced sound.",
    price: 199,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    category: "Electronics",
    stock: 20
  },
  {
    name: "Minimal Ceramic Vase",
    description: "Architectural ceramic vase with a timeless minimalist design.",
    price: 72,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600",
    category: "Home & Living",
    stock: 15
  },
  {
    name: "Classic Leather Sneakers",
    description: "Versatile premium leather sneakers for everyday comfort.",
    price: 145,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    category: "Footwear",
    stock: 22
  },
  {
    name: "Silk Evening Dress",
    description: "Beautiful flowing silk dress designed for elegant occasions.",
    price: 275,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
    category: "Fashion",
    stock: 12
  },
  {
    name: "Leather Crossbody Bag",
    description: "Compact premium leather bag with a clean contemporary design.",
    price: 210,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    category: "Accessories",
    stock: 18
  },
  {
    name: "Luxury Facial Moisturizer",
    description: "Nourishing daily moisturizer with a smooth lightweight texture.",
    price: 68,
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600",
    category: "Beauty",
    stock: 28
  },
  {
    name: "Wireless Charging Speaker",
    description: "Modern wireless audio speaker with rich sound and elegant styling.",
    price: 135,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    category: "Electronics",
    stock: 16
  },
  {
    name: "Linen Lounge Chair",
    description: "Contemporary lounge chair with a soft neutral linen finish.",
    price: 420,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    category: "Home & Living",
    stock: 8
  },
  {
    name: "Leather Ankle Boots",
    description: "Refined leather ankle boots with a comfortable everyday fit.",
    price: 185,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
    category: "Footwear",
    stock: 14
  },
  {
    name: "Classic Wool Coat",
    description: "Timeless wool coat with a tailored fit for colder seasons.",
    price: 350,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600",
    category: "Fashion",
    stock: 10
  },
  {
    name: "Modern Sunglasses",
    description: "Contemporary sunglasses with a premium lightweight frame.",
    price: 115,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    category: "Accessories",
    stock: 24
  },
  {
    name: "Designer Table Clock",
    description: "Minimal decorative clock for a sophisticated living space.",
    price: 95,
    image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600",
    category: "Home & Living",
    stock: 12
  },
  {
    name: "Premium Running Shoes",
    description: "Lightweight performance shoes with cushioned support.",
    price: 160,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    category: "Footwear",
    stock: 20
  }
];

async function seedProducts() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from backend/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log(`${products.length} products added successfully!`);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
