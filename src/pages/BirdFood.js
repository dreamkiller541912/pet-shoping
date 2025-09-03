import React from "react";
import { Box, Grid, Card, CardContent, CardMedia, Typography, Button, IconButton, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const birdFoodItems = [
  { id: 1, name: "Seed Mix", price: 200, description: "Healthy seed mix for birds.", image: "https://via.placeholder.com/150?text=Seed+Mix" },
  { id: 2, name: "Pellets", price: 250, description: "Balanced nutrition pellets.", image: "https://via.placeholder.com/150?text=Pellets" },
  { id: 3, name: "Millet Spray", price: 180, description: "Treat for small birds.", image: "https://via.placeholder.com/150?text=Millet+Spray" },
  { id: 4, name: "Vitamin Supplement", price: 300, description: "Keeps birds healthy.", image: "https://via.placeholder.com/150?text=Vitamins" },
  { id: 5, name: "Cuttlefish Bone", price: 150, description: "For beak health.", image: "https://via.placeholder.com/150?text=Cuttlefish+Bone" },
  { id: 6, name: "Fruit Mix", price: 220, description: "Natural fruit treats.", image: "https://via.placeholder.com/150?text=Fruit+Mix" },
  { id: 7, name: "Nectar", price: 200, description: "For hummingbirds.", image: "https://via.placeholder.com/150?text=Nectar" },
  { id: 8, name: "Egg Food", price: 280, description: "Protein-rich food.", image: "https://via.placeholder.com/150?text=Egg+Food" },
  { id: 9, name: "Sprouted Seeds", price: 250, description: "Healthy sprouted seeds.", image: "https://via.placeholder.com/150?text=Sprouted+Seeds" },
  { id: 10, name: "Grit", price: 100, description: "Aids digestion.", image: "https://via.placeholder.com/150?text=Grit" },
];

function BirdFood({ cart, setCart }) {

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
      <Typography variant="h4" align="center" gutterBottom>Bird Food Products 🐦</Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {birdFoodItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card elevation={3} sx={{ p: 2 }}>
              <CardMedia
                component="img"
                height="150"
                image={item.image}
                alt={item.name}
                sx={{ objectFit: "contain", mb: 1 }}
              />
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>{item.description}</Typography>
                <Typography variant="subtitle1" color="primary">₹{item.price}</Typography>
              </CardContent>

              {/* Quantity Selector */}
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1, mt: 1 }}>
                <IconButton color="secondary" onClick={() => decrement(item)}><RemoveIcon /></IconButton>
                <TextField
                  value={getQuantity(item.id)}
                  inputProps={{ readOnly: true, style: { textAlign: 'center', width: 40 } }}
                  variant="outlined"
                  size="small"
                  sx={{ mx: 1 }}
                />
                <IconButton color="primary" onClick={() => increment(item)}><AddIcon /></IconButton>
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

export default BirdFood;
