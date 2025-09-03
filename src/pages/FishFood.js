import React from "react";
import { Box, Grid, Card, CardContent, CardMedia, Typography, Button, IconButton, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const fishFoodItems = [
  { id: 1, name: "Flake Food", price: 150, description: "Nourishing flakes for tropical fish.", image: "https://via.placeholder.com/150?text=Flake+Food" },
  { id: 2, name: "Pellet Food", price: 200, description: "Sinking pellets for bottom feeders.", image: "https://via.placeholder.com/150?text=Pellet+Food" },
  { id: 3, name: "Freeze-Dried Bloodworms", price: 250, description: "Protein-rich treats.", image: "https://via.placeholder.com/150?text=Bloodworms" },
  { id: 4, name: "Tropical Fish Mix", price: 300, description: "Balanced diet for tropical fish.", image: "https://via.placeholder.com/150?text=Tropical+Mix" },
  { id: 5, name: "Goldfish Flakes", price: 180, description: "Special flakes for goldfish.", image: "https://via.placeholder.com/150?text=Goldfish+Flakes" },
  { id: 6, name: "Shrimp Pellets", price: 220, description: "For small freshwater fish.", image: "https://via.placeholder.com/150?text=Shrimp+Pellets" },
  { id: 7, name: "Algae Wafers", price: 200, description: "For herbivorous fish.", image: "https://via.placeholder.com/150?text=Algae+Wafers" },
  { id: 8, name: "Frozen Brine Shrimp", price: 300, description: "Protein-rich frozen food.", image: "https://via.placeholder.com/150?text=Brine+Shrimp" },
  { id: 9, name: "Cichlid Pellets", price: 350, description: "Special nutrition for cichlids.", image: "https://via.placeholder.com/150?text=Cichlid+Pellets" },
  { id: 10, name: "Tetra Min Flakes", price: 150, description: "Daily nutrition for tetras.", image: "https://via.placeholder.com/150?text=Tetra+Min" },
];

function FishFood({ cart, setCart }) {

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
    <Box sx={{ mt: 5, px: 2 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Fish Food Products 🐠
      </Typography>

      <Grid container spacing={3} sx={{ alignItems: "stretch" }}>
        {fishFoodItems.map((item) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={item.id}
            sx={{ display: "flex" }} // ensures card stretches
          >
            <Card
              elevation={3}
              sx={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                justifyContent: "space-between",
                p: 2,
                minHeight: 350, // uniform minimum height for all cards
              }}
            >
              <Box>
                <CardMedia
                  component="img"
                  height="150"
                  image={item.image}
                  alt={item.name}
                  sx={{ objectFit: "contain", mb: 1 }}
                />
                <CardContent
                  sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      mb: 1,
                      flexGrow: 1,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {item.description}
                  </Typography>
                  <Typography variant="subtitle1" color="primary">
                    ₹{item.price}
                  </Typography>
                </CardContent>
              </Box>

              {/* Quantity Selector */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mt: 1,
                  mb: 1,
                }}
              >
                <IconButton color="secondary" onClick={() => decrement(item)}>
                  <RemoveIcon />
                </IconButton>
                <TextField
                  value={getQuantity(item.id)}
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

export default FishFood;
