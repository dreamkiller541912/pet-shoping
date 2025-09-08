// src/admin/CategoryManagement.js
import React, { useState } from "react";
import { Box, Typography, TextField, Button, List, ListItem, ListItemText, Paper } from "@mui/material";

function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (!name) return;
    setCategories([...categories, { id: Date.now(), name }]);
    setName("");
  };

  const handleDelete = (id) => setCategories(categories.filter(c => c.id !== id));

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>Manage Categories</Typography>
      <Paper sx={{ p: 3, mb: 3 }}>
        <TextField label="Category Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ mr: 2 }} />
        <Button variant="contained" onClick={handleAdd}>Add</Button>
      </Paper>

      <List>
        {categories.map((c) => (
          <ListItem
            key={c.id}
            secondaryAction={<Button color="error" onClick={() => handleDelete(c.id)}>Delete</Button>}
          >
            <ListItemText primary={c.name} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default CategoryManagement;
