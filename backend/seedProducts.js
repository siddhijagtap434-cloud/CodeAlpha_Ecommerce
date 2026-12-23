
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
    {
        name: "Wireless Headphones",
        description: "Comfortable wireless headphones with clear sound.",
        price: 1499,
        image: "https://placehold.co/400x400?text=Headphones",
        category: "Electronics",
        stock: 20
    },
    {
        name: "Smart Watch",
        description: "Modern smartwatch with fitness tracking features.",
        price: 2499,
        image: "https://placehold.co/400x400?text=Smart+Watch",
        category: "Electronics",
        stock: 15
    },
    {
        name: "Running Shoes",
        description: "Lightweight and comfortable everyday running shoes.",
        price: 1999,
        image: "https://placehold.co/400x400?text=Shoes",
        category: "Fashion",
        stock: 25
    },
    {
        name: "Travel Backpack",
        description: "Spacious backpack for college and travel.",
        price: 999,
        image: "https://placehold.co/400x400?text=Backpack",
        category: "Accessories",
        stock: 30
    },
    {
        name: "Water Bottle",
        description: "Reusable water bottle for everyday use.",
        price: 399,
        image: "https://placehold.co/400x400?text=Bottle",
        category: "Lifestyle",
        stock: 40
    },
    {
        name: "Bluetooth Speaker",
        description: "Portable speaker with powerful sound.",
        price: 1299,
        image: "https://placehold.co/400x400?text=Speaker",
        category: "Electronics",
        stock: 18
    }
];

async function seedProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log("Products added successfully!");

    } catch (error) {
        console.log("Error:", error.message);

    } finally {
        await mongoose.disconnect();
    }
}

seedProducts();
