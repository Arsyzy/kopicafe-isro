import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

// Setup __dirname di ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve file static frontend
app.use(express.static(path.join(__dirname, "frontend")));

// ===== Contoh API =====
app.get("/api", (req, res) => {
  res.json({ message: "Kopi Cafe API is running" });
});

app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "Espresso", category: "Coffee", price: 15000, imageUrl: "/img/kopi-hitam.jpg", description: "Kopi hitam pekat" },
    { id: 2, name: "Latte", category: "Coffee", price: 20000, imageUrl: "/img/kopsus-aren.jpg", description: "Kopi susu lembut" },
    { id: 3, name: "Roti Bakar", category: "Snack", price: 15000, imageUrl: "/img/roti-bakar.jpg", description: "Roti Bakar Coklat" },
    { id: 4, name: "Latte", category: "Coffee", price: 20000, imageUrl: "/img/kopsus-aren.jpg", description: "Kopi susu lembut" },
    { id: 5, name: "Latte", category: "Coffee", price: 20000, imageUrl: "/img/kopsus-aren.jpg", description: "Kopi susu lembut" },
    { id: 6, name: "Latte", category: "Coffee", price: 20000, imageUrl: "/img/kopsus-aren.jpg", description: "Kopi susu lembut" },
    { id: 7, name: "Latte", category: "Coffee", price: 20000, imageUrl: "/img/kopsus-aren.jpg", description: "Kopi susu lembut" },
    { id: 8, name: "Latte", category: "Coffee", price: 20000, imageUrl: "/img/kopsus-aren.jpg", description: "Kopi susu lembut" }
  ]);
});

app.post("/api/orders", (req, res) => {
  // Contoh response
  res.json({
    order: {
      id: 1,
      total: 35000,
      status: "Menunggu",
    }
  });
});

app.get("/api/orders", (req, res) => {
  res.json([
    { id: 1, total: 35000, status: "Menunggu", created_at: new Date() }
  ]);
});

// Biar kalau akses path non-API, tetap kirim index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend"));
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
