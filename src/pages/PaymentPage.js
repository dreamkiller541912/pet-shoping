import React, { useState } from "react";
import { Box, Typography, Grid, TextField, Button, Radio, RadioGroup, FormControlLabel, FormLabel, Card, CardContent } from "@mui/material";

function PaymentPage({ cart, setCart }) {
  const totalPrice = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardForm, setCardForm] = useState({ name: "", cardNumber: "", expiry: "", cvv: "" });
  const [upiId, setUpiId] = useState("");

  const handleCardChange = (e) => setCardForm({ ...cardForm, [e.target.name]: e.target.value });

  const handlePayment = () => {
    if (paymentMethod === "card") {
      const { name, cardNumber, expiry, cvv } = cardForm;
      if (!name || !cardNumber || !expiry || !cvv) {
        alert("Please fill all card details!");
        return;
      }
    } else if (paymentMethod === "upi") {
      if (!upiId) {
        alert("Please enter your UPI ID!");
        return;
      }
    }

    alert(`Payment successful! Total: ₹${totalPrice}`);
    setCart([]); // Clear cart after payment
  };

  return (
    <Box sx={{ mt: 5, px: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Checkout 💳
      </Typography>

      {/* Cart Summary */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5">Your Order:</Typography>
        {cart.map((item) => (
          <Typography key={item.id}>
            {item.name} × {item.quantity || 1} = ₹{item.price * (item.quantity || 1)}
          </Typography>
        ))}
        <Typography variant="h6" sx={{ mt: 1 }}>
          Total: ₹{totalPrice}
        </Typography>
      </Box>

      {/* Payment Method */}
      <Card sx={{ p: 2, mb: 3 }}>
        <CardContent>
          <FormLabel component="legend">Select Payment Method:</FormLabel>
          <RadioGroup
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <FormControlLabel value="card" control={<Radio />} label="Credit/Debit Card" />
            <FormControlLabel value="upi" control={<Radio />} label="UPI" />
          </RadioGroup>

          {paymentMethod === "card" && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Name on Card"
                  name="name"
                  value={cardForm.name}
                  onChange={handleCardChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Card Number"
                  name="cardNumber"
                  value={cardForm.cardNumber}
                  onChange={handleCardChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="Expiry (MM/YY)"
                  name="expiry"
                  value={cardForm.expiry}
                  onChange={handleCardChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="CVV"
                  name="cvv"
                  value={cardForm.cvv}
                  onChange={handleCardChange}
                  fullWidth
                  required
                />
              </Grid>
            </Grid>
          )}

          {paymentMethod === "upi" && (
            <TextField
              label="Enter UPI ID"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              fullWidth
              sx={{ mt: 2 }}
            />
          )}
        </CardContent>
      </Card>

      <Button
        variant="contained"
        color="success"
        fullWidth
        sx={{ py: 1.5 }}
        onClick={handlePayment}
      >
        Pay ₹{totalPrice}
      </Button>
    </Box>
  );
}

export default PaymentPage;
