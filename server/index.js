const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("ShopEase E-Commerce API is running!");
});

app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "Wireless Headphones", price: 1499 },
    { id: 2, name: "Smart Watch", price: 2199 },
    { id: 3, name: "Running Shoes", price: 1799 },
    { id: 4, name: "Travel Backpack", price: 999 },
    { id: 5, name: "Sunglasses", price: 699 },
    { id: 6, name: "Water Bottle", price: 399 }
  ]);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ShopEase server running on port ${PORT}`);
});
