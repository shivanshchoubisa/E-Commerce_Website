import mongoose from "mongoose";
import * as dotenv from "dotenv";
import Products from "./models/Products.js";

dotenv.config();

// Sample products - modify these with your own product data
const products = [
  {
    title: "Classic White T-Shirt",
    name: "Premium Cotton T-Shirt",
    desc: "Comfortable and stylish white t-shirt made from 100% premium cotton. Perfect for everyday wear.",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    price: {
      org: 29.99,
      mrp: 39.99,
      off: 25
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: ["Men", "Clothing", "T-Shirts"]
  },
  {
    title: "Blue Denim Jeans",
    name: "Slim Fit Blue Jeans",
    desc: "Classic blue jeans with modern slim fit design. Made from high-quality denim fabric.",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
    price: {
      org: 49.99,
      mrp: 69.99,
      off: 28
    },
    sizes: ["28", "30", "32", "34", "36"],
    category: ["Men", "Clothing", "Jeans"]
  },
  {
    title: "Black Leather Jacket",
    name: "Classic Leather Jacket",
    desc: "Stylish black leather jacket with a timeless design. Perfect for any occasion.",
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    price: {
      org: 199.99,
      mrp: 299.99,
      off: 33
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["Men", "Clothing", "Jackets"]
  },
  {
    title: "White Sneakers",
    name: "Comfortable Running Shoes",
    desc: "Lightweight and comfortable white sneakers perfect for daily wear and sports activities.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    price: {
      org: 79.99,
      mrp: 99.99,
      off: 20
    },
    sizes: ["7", "8", "9", "10", "11", "12"],
    category: ["Men", "Footwear", "Sneakers"]
  },
  {
    title: "Summer Dress",
    name: "Floral Print Summer Dress",
    desc: "Beautiful floral print summer dress made from breathable fabric. Perfect for warm weather.",
    img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
    price: {
      org: 39.99,
      mrp: 59.99,
      off: 33
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: ["Women", "Clothing", "Dresses"]
  }
];

const addProducts = async () => {
  try {
    if (!process.env.MODNO_DB) {
      console.error("ERROR: MODNO_DB environment variable is not set!");
      console.error("Please create a .env file in the server directory with MODNO_DB=your_mongodb_connection_string");
      process.exit(1);
    }

    mongoose.set("strictQuery", true);
    await mongoose.connect(process.env.MODNO_DB);
    console.log("✅ Connected to MongoDB");

    // Clear existing products (optional - remove this if you want to keep existing products)
    // await Products.deleteMany({});
    // console.log("Cleared existing products");

    const createdProducts = await Products.insertMany(products);
    console.log(`✅ Successfully added ${createdProducts.length} products`);
    console.log("\nProducts added:");
    createdProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.title} - $${product.price.org}`);
    });
    
    await mongoose.connection.close();
    console.log("\n✅ Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding products:", error.message);
    if (error.code === 11000) {
      console.error("Note: Some products might already exist (duplicate key error)");
    }
    process.exit(1);
  }
};

addProducts();

