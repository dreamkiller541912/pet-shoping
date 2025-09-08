// src/admin/ProductManagement.js
import React, { useState } from "react";
import {
  Box, Typography, TextField, Button, Table, TableHead,
  TableRow, TableCell, TableBody, Paper
} from "@mui/material";

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "" });

  const handleAdd = () => {
    if (!form.name || !form.price || !form.category) return;
    setProducts([...products, { id: Date.now(), ...form }]);
    setForm({ name: "", price: "", category: "" });
  };

  const handleDelete = (id) => setProducts(products.filter(p => p.id !== id));

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>Manage Products</Typography>
      <Paper sx={{ p: 3, mb: 3 }}>
        <TextField label="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} sx={{ mr: 2 }} />
        <TextField label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} sx={{ mr: 2 }} />
        <TextField label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} sx={{ mr: 2 }} />
        <Button variant="contained" onClick={handleAdd}>Add</Button>
      </Paper>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.name}</TableCell>
              <TableCell>₹{p.price}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>
                <Button color="error" onClick={() => handleDelete(p.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}

export default ProductManagement;
