import React from "react";
import { Box, Typography, Grid, Card, CardContent, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Cat", description: "All cat products 🐱", path: "/cat-food" },
  { name: "Dog", description: "All dog products 🐶", path: "/dog-food" },
  { name: "Fish", description: "Aquatic pets 🐠", path: "/fish-food" },
  { name: "Bird", description: "Bird supplies 🐦", path: "/bird-food" },
];

function Shop() {
  const navigate = useNavigate();
  return (
    <Box sx={{ mt: 5, px: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>Welcome to Pet Shop</Typography>
      <Typography variant="subtitle1" align="center" gutterBottom>Choose a category to start shopping</Typography>

      <Grid container spacing={3} sx={{ mt: 2, justifyContent: "center" }}>
        {categories.map((cat) => (
          <Grid item xs={12} sm={6} md={3} key={cat.name}>
            <Card elevation={3} sx={{ textAlign: "center", p: 2, cursor: "pointer", "&:hover": { transform: "scale(1.05)", transition: "0.3s" } }}>
              <CardContent>
                <Typography variant="h6">{cat.name}</Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>{cat.description}</Typography>
                <Button variant="contained" color="primary" onClick={() => navigate(cat.path)}>Shop {cat.name}</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Shop;
