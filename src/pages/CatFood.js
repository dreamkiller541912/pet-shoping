import React, { useState, useEffect } from "react";
import { Box, Grid, Card, CardContent, CardMedia, Typography, Button, IconButton, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import axios from "axios";

function CatFood({ cart, setCart }) {
  const [catFoodItems, setCatFoodItems] = useState([]);

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        // Filter only Cat Food products
        const catProducts = res.data.filter(item => item.category.toLowerCase().includes("cat"));
        setCatFoodItems(catProducts);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  const getQuantity = (itemId) => {
    const existing = cart.find(i => i.id === itemId);
    return existing ? existing.quantity : 0;
  };

  const increment = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const decrement = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      if (existing.quantity === 1) {
        setCart(cart.filter(i => i.id !== item.id));
      } else {
        setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i));
      }
    }
  };

  const addToCart = (item) => {
    const quantity = getQuantity(item.id);
    if (quantity === 0) increment(item);
    alert(`${item.name} added to cart 🛒`);
  };

  return (
    <Box sx={{ mt: 5, px: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>Cat Food Products 🐱</Typography>
      <Grid container spacing={2} sx={{ mt: 2 }}>
  {catFoodItems.map((item) => (
    <Grid
      item
      xs={12}
      sm={6}
      md={2.4} // 12 / 5 = 2.4 → 5 cards in a row
      key={item._id}
    >
      <Card elevation={3} sx={{ p: 2, height: "100%" }}>
       <CardMedia
  component="img"
  image={item.image}
  alt={item.name}
  sx={{ width: "100%", height: 200, objectFit: "contain" }}
/>
        <CardContent>
          <Typography variant="h6" noWrap>{item.name}</Typography>
          <Typography
            variant="body2"
            sx={{
              mb: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {item.description || "Delicious cat food"}
          </Typography>
          <Typography variant="subtitle1" color="primary">
            ₹{item.price}
          </Typography>
        </CardContent>

        {/* Quantity Selector */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 1,
            mt: 1,
          }}
        >
          <IconButton color="secondary" onClick={() => decrement(item)}>
            <RemoveIcon />
          </IconButton>
          <TextField
            value={getQuantity(item._id)}
            inputProps={{ readOnly: true, style: { textAlign: "center", width: 40 } }}
            variant="outlined"
            size="small"
            sx={{ mx: 1 }}
          />
          <IconButton color="primary" onClick={() => increment(item)}>
            <AddIcon />
          </IconButton>
        </Box>

        {/* Add to Cart Button */}
        <Button
          variant="contained"
          color="success"
          fullWidth
          onClick={() => addToCart(item)}
          sx={{ borderRadius: 2, py: 1.5 }}
        >
          🛒 Add to Cart
        </Button>
      </Card>
    </Grid>
  ))}
</Grid>

    </Box>
  );
}

export default CatFood;
