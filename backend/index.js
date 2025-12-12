import express from "express";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello, Kenil!");
});

app.get("/about", (req, res) => {
  res.send("This is the about page.");
});

app.get("/products", (req, res) => {
  res.json({
    products: [
      { id: 1, name: "Product A", price: 100 },
      { id: 2, name: "Product B", price: 150 },
      { id: 3, name: "Product C", price: 200 },
    ],
  });
});

app.post("/data", (req, res) => {
  const receivedData = req.body;
  res.json({ message: "Data received successfully", data: receivedData });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
