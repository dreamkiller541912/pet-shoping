import React, { useState } from "react";
import axios from "axios";
import { Box, Typography, Grid, TextField, Button, Radio, RadioGroup, FormControlLabel, FormLabel, Card, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";

function PaymentPage({ cart, setCart }) {
  const navigate = useNavigate();
  const totalPrice = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardForm, setCardForm] = useState({ name: "", cardNumber: "", expiry: "", cvv: "" });
  const [upiId, setUpiId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCardChange = (e) => setCardForm({ ...cardForm, [e.target.name]: e.target.value });

  const handlePayment = async () => {
    // Validate form
    if (!cart || cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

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

    // Prepare order payload
    const orderPayload = {
      items: cart.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity || 1,
      })),
      totalPrice,
      paymentMethod,
      paymentDetails: paymentMethod === "card" ? cardForm : { upiId },
    };

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:5000/api/orders", orderPayload);
      console.log("Order Response:", response.data);

      alert("Payment successful! Order placed ✅");
      setCart([]); // clear cart
      navigate("/"); // redirect to homepage or order success page
    } catch (err) {
      console.error("Payment error:", err);
      alert("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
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
          <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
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
        disabled={loading}
      >
        {loading ? "Processing..." : `Pay ₹${totalPrice}`}
      </Button>
    </Box>
  );
}

export default PaymentPage;
