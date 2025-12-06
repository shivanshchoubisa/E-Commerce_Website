import mongoose from "mongoose";
import * as dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Products from "./models/Products.js";

dotenv.config();

// Get current directory for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Default JSON file path
const JSON_FILE_PATH = path.join(__dirname, "products.json");

const addProductsFromJson = async () => {
  try {
    // Check if .env file exists
    if (!process.env.MODNO_DB) {
      console.error("ERROR: MODNO_DB environment variable is not set!");
      console.error("Please create a .env file in the server directory with MODNO_DB=your_mongodb_connection_string");
      process.exit(1);
    }

    // Check if JSON file exists
    if (!fs.existsSync(JSON_FILE_PATH)) {
      console.error(`ERROR: JSON file not found at: ${JSON_FILE_PATH}`);
      console.error("\nCreating sample products.json file...");
      
      // Create sample JSON file
      const sampleProducts = [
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
        }
      ];
      
      fs.writeFileSync(JSON_FILE_PATH, JSON.stringify(sampleProducts, null, 2));
      console.log(`✅ Created sample products.json file at: ${JSON_FILE_PATH}`);
      console.log("Please edit this file with your products and run the script again.");
      process.exit(0);
    }

    // Read JSON file
    console.log(`📖 Reading products from: ${JSON_FILE_PATH}`);
    const jsonData = fs.readFileSync(JSON_FILE_PATH, "utf8");
    const products = JSON.parse(jsonData);

    // Validate products array
    if (!Array.isArray(products)) {
      console.error("ERROR: JSON file must contain an array of products");
      process.exit(1);
    }

    if (products.length === 0) {
      console.error("ERROR: Products array is empty");
      process.exit(1);
    }

    console.log(`✅ Found ${products.length} product(s) in JSON file`);

    // Validate product structure
    const requiredFields = ["title", "name", "desc", "img", "price"];
    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      for (const field of requiredFields) {
        if (!product[field]) {
          console.error(`ERROR: Product ${i + 1} is missing required field: ${field}`);
          process.exit(1);
        }
      }
      if (!product.price.org || !product.price.mrp) {
        console.error(`ERROR: Product ${i + 1} price must have 'org' and 'mrp' fields`);
        process.exit(1);
      }
    }

    // Connect to MongoDB
    mongoose.set("strictQuery", true);
    await mongoose.connect(process.env.MODNO_DB);
    console.log("✅ Connected to MongoDB");

    // Insert products
    const createdProducts = await Products.insertMany(products, { ordered: false });
    console.log(`✅ Successfully added ${createdProducts.length} product(s)`);
    
    console.log("\n📦 Products added:");
    createdProducts.forEach((product, index) => {
      console.log(`  ${index + 1}. ${product.title} - $${product.price.org}`);
    });

    await mongoose.connection.close();
    console.log("\n✅ Database connection closed");
    process.exit(0);
  } catch (error) {
    if (error.code === 11000) {
      console.error("❌ Error: Some products might already exist (duplicate key error)");
      console.error("   Tip: Products with duplicate titles/names cannot be added");
    } else if (error.name === "SyntaxError") {
      console.error("❌ Error: Invalid JSON format in products.json");
      console.error(`   Details: ${error.message}`);
    } else {
      console.error("❌ Error adding products:", error.message);
    }
    console.error("\nFull error:", error);
    process.exit(1);
  }
};

addProductsFromJson();

