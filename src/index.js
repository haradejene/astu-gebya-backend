import express from "express";
import cors from "cors";
import "./env.js";
import authRoutes from "./authRoutes.js";
import productRoutes from "./productsRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/products", productRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Server is alive ✅" });
});

app.use("/auth", authRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
