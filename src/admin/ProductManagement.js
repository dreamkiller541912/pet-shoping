import React, { useState } from "react";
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
} from "@mui/material";

function ProductManagement() {
  const categories = ["Bird Food", "Cat Food", "Dog Food", "Fish Food"];
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "", image: "" });
  const [filterCategory, setFilterCategory] = useState("");

  const handleAdd = () => {
    if (!form.name || !form.price || !form.category || !form.image) return;
    setProducts([...products, { id: Date.now(), ...form }]);
    setForm({ name: "", price: "", category: "", image: "" });
  };

  const handleDelete = (id) => setProducts(products.filter((p) => p.id !== id));

  // Filter products based on selected category
  const displayedProducts = filterCategory
    ? products.filter((p) => p.category === filterCategory)
    : products;

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        Manage Products
      </Typography>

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
            label="Category"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button variant="contained" onClick={handleAdd}>
          Add
        </Button>
      </Paper>

      {/* Filter Products by Category */}
      <FormControl sx={{ mb: 2, minWidth: 200 }}>
        <InputLabel>Filter by Category</InputLabel>
        <Select
          value={filterCategory}
          label="Filter by Category"
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <MenuItem value="">All</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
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
            <TableRow key={p.id}>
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
                <Button color="error" onClick={() => handleDelete(p.id)}>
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
