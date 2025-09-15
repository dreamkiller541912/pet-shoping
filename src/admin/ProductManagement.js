import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  MenuItem,
  Select,
  InputLabel, 
  FormControl,
  Alert,
} from "@mui/material";
import axios from "axios";

function ProductManagement() {
  const categories = ["Bird Food", "Cat Food", "Dog Food", "Fish Food"];
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "", image: "" });
  const [filterCategory, setFilterCategory] = useState("");
  const [error, setError] = useState("");

  // JWT token for admin authentication
  const token = localStorage.getItem("token");

  // Fetch products from backend on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err.response?.data || err.message);
      setError("Failed to fetch products from server");
    }
  };

  // Add product to MongoDB
  const handleAdd = async () => {
    setError("");
    if (!form.name || !form.price || !form.category || !form.image) {
      setError("Please fill all fields");
      return;
    }

    if (!token) {
      setError("You must be logged in as admin to add products");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/products",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProducts([...products, res.data]);
      setForm({ name: "", price: "", category: "", image: "" });
    } catch (err) {
      console.error("Error adding product:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to add product. Make sure you are admin.");
    }
  };

  // Delete product from MongoDB
  const handleDelete = async (id) => {
    setError("");
    if (!token) {
      setError("You must be logged in as admin to delete products");
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting product:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to delete product");
    }
  };

  // Filter products by category
  const displayedProducts = filterCategory
    ? products.filter((p) => p.category === filterCategory)
    : products;

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        Manage Products
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Add Product Form */}
      <Paper sx={{ p: 3, mb: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
        <TextField
          label="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <TextField
          label="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <TextField
          label="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button variant="contained" onClick={handleAdd}>Add</Button>
      </Paper>

      {/* Filter Products by Category */}
      <FormControl sx={{ mb: 2, minWidth: 200 }}>
        <InputLabel>Filter by Category</InputLabel>
        <Select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <MenuItem value="">All</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Product Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Image</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {displayedProducts.map((p) => (
            <TableRow key={p._id}>
              <TableCell>
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ width: "60px", height: "60px", objectFit: "cover" }}
                  />
                )}
              </TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>₹{p.price}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>
                <Button color="error" onClick={() => handleDelete(p._id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}

export default ProductManagement;
