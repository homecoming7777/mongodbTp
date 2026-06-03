const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/shopdb")
.then(() => console.log("Connected"));


const Product = mongoose.model("Product", {
  nom: String,
  prix: Number
});



app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});


app.post("/products", async (req, res) => {
  const product = new Product(req.body);

  await product.save();

  res.json(product);
});


app.put("/products/:id", async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(product);
});


app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Server started");
});