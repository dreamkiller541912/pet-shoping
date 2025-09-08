import React from "react";
import { Box, Grid, Card, CardContent, CardMedia, Typography, Button, IconButton, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const catFoodItems = [
  { id: 1, name: "Premium Cat Kibble", price: 500, description: "High-quality dry food for adult cats.", image: "https://tse2.mm.bing.net/th/id/OIP.UgIP1iCkYzJZsPR7v7GSCAHaHa?pid=Api&P=0&h=180" },
  { id: 2, name: "Salmon Cat Treats", price: 200, description: "Tasty salmon-flavored treats.", image: "https://tse4.mm.bing.net/th/id/OIP.e9AYW4R62dkDUJ76oqSZOAHaHa?pid=Api&P=0&h=180" },
  // ... other items
];

function CatFood({ cart, setCart }) {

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
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {catFoodItems.map((item) => (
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

export default CatFood;
