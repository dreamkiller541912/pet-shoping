import React from "react";
import { Box, Grid, Card, CardContent, CardMedia, Typography, Button, IconButton, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const dogFoodItems = [
  { id: 1, name: "Beef Kibble", price: 500, description: "High-quality dry food for adult dogs.", image: "https://via.placeholder.com/150?text=Beef+Kibble" },
  { id: 2, name: "Chicken Bites", price: 250, description: "Tasty chicken treats for dogs.", image: "https://via.placeholder.com/150?text=Chicken+Bites" },
  { id: 3, name: "Salmon Wet Food", price: 400, description: "Moist and nutritious wet food.", image: "https://via.placeholder.com/150?text=Salmon+Wet+Food" },
  { id: 4, name: "Grain-Free Dog Food", price: 450, description: "Perfect for sensitive stomachs.", image: "https://via.placeholder.com/150?text=Grain-Free" },
  { id: 5, name: "Puppy Growth Formula", price: 600, description: "Supports healthy puppy growth.", image: "https://via.placeholder.com/150?text=Puppy+Formula" },
  { id: 6, name: "Dental Care Chews", price: 300, description: "Helps maintain teeth health.", image: "https://via.placeholder.com/150?text=Dental+Chews" },
  { id: 7, name: "Lamb Treats", price: 350, description: "Delicious lamb-flavored treats.", image: "https://via.placeholder.com/150?text=Lamb+Treats" },
  { id: 8, name: "Indoor Dog Food", price: 380, description: "Specially designed for indoor dogs.", image: "https://via.placeholder.com/150?text=Indoor+Dog+Food" },
  { id: 9, name: "Chicken & Rice", price: 420, description: "Balanced nutrition with chicken and rice.", image: "https://via.placeholder.com/150?text=Chicken+%26+Rice" },
  { id: 10, name: "Beef Jerky", price: 220, description: "Tasty jerky treats for dogs.", image: "https://via.placeholder.com/150?text=Beef+Jerky" },
];

function DogFood({ cart, setCart }) {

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
      <Typography variant="h4" align="center" gutterBottom>Dog Food Products 🐶</Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {dogFoodItems.map((item) => (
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

export default DogFood;
