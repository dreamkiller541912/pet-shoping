import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  IconButton,
  TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import axios from "axios";

function BirdFood({ cart, setCart }) {
  const [products, setProducts] = useState([]);

  // Fetch bird food products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        const filtered = res.data.filter((item) =>
          item.category.toLowerCase().includes("bird")
        );
        setProducts(filtered);
      } catch (err) {
        console.error("Error fetching bird food:", err);
      }
    };
    fetchProducts();
  }, []);

  // Get quantity from cart
  const getQuantity = (itemId) => {
    const existing = cart.find((i) => i._id === itemId);
    return existing ? existing.quantity : 0;
  };

  const increment = (item) => {
    const existing = cart.find((i) => i._id === item._id);
    if (existing) {
      setCart(
        cart.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const decrement = (item) => {
    const existing = cart.find((i) => i._id === item._id);
    if (existing) {
      if (existing.quantity === 1) {
        setCart(cart.filter((i) => i._id !== item._id));
      } else {
        setCart(
          cart.map((i) =>
            i._id === item._id ? { ...i, quantity: i.quantity - 1 } : i
          )
        );
      }
    }
  };

  const addToCart = (item) => {
    const quantity = getQuantity(item._id);
    if (quantity === 0) increment(item);
    alert(`${item.name} added to cart 🐦🛒`);
  };

  return (
    <Box sx={{ mt: 5, px: 2 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Bird Food Products 🐦
      </Typography>

      <Grid container spacing={3} sx={{ alignItems: "stretch" }}>
        {products.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item._id} sx={{ display: "flex" }}>
            <Card
              elevation={3}
              sx={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                justifyContent: "space-between",
                p: 2,
                minHeight: 350,
              }}
            >
              <Box>
               <CardMedia
  component="img"
  image={item.image}
  alt={item.name}
  sx={{ width: "100%", height: 200, objectFit: "contain" }}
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
                    {item.description || "Nutritious food for birds"}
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
                  value={getQuantity(item._id)}
                  inputProps={{
                    readOnly: true,
                    style: { textAlign: "center", width: 40 },
                  }}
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

export default BirdFood;
