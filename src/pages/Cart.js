//src/pages/Cart.js
import React from "react";
import { Box, Typography, Grid, Card, CardContent, IconButton, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom"; // <-- import this

function Cart({ cart, setCart }) {
  const navigate = useNavigate(); // <-- initialize navigate
  const totalPrice = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const increment = (item) => {
    setCart(cart.map(i => i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i));
  };

  const decrement = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      if ((existing.quantity || 1) === 1) {
        setCart(cart.filter(i => i.id !== item.id));
      } else {
        setCart(cart.map(i => i.id === item.id ? { ...i, quantity: (i.quantity || 1) - 1 } : i));
      }
    }
  };

  const removeItem = (item) => {
    setCart(cart.filter(i => i.id !== item.id));
  };

  return (
    <Box sx={{ mt: 5, px: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Your Cart 🛒
      </Typography>

      {cart.length === 0 ? (
        <Typography variant="h6" align="center">
          Your cart is empty.
        </Typography>
      ) : (
        <>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {cart.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Card elevation={3} sx={{ p: 2 }}>
                  <CardContent>
                    <Typography variant="h6">{item.name}</Typography>
                    {item.description && <Typography variant="body2">{item.description}</Typography>}

                    {/* Quantity controls */}
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                      <IconButton color="secondary" onClick={() => decrement(item)}>
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 2 }}>{item.quantity || 1}</Typography>
                      <IconButton color="primary" onClick={() => increment(item)}>
                        <AddIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => removeItem(item)} sx={{ ml: 2 }}>
                        <DeleteIcon />
                      </IconButton>
                    </Box>

                    <Typography variant="subtitle1" color="primary" sx={{ mt: 1 }}>
                      ₹{item.price} × {item.quantity || 1} = ₹{item.price * (item.quantity || 1)}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Total and Proceed to Payment Button */}
          <Box sx={{ mt: 3, textAlign: 'right' }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Total: ₹{totalPrice}
            </Typography>
            <Button
              variant="contained"
              color="success"
              onClick={() => navigate("/payment")} // <-- navigate to payment page
            >
              Proceed to Payment
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
}

export default Cart;
