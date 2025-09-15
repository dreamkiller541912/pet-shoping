import React, { useState } from "react";
import { Box, Typography, TextField, Button, Paper, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SignUp() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!name || !phone || !email || !password) {
      setError("All fields are required");
      return;
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Phone must be 10 digits");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email format");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/signup", {
        username: name,
        phone,
        email,
        password,
      });

      alert(`Signup successful! Assigned role: ${res.data.role}`);

      // Redirect admin to login or admin page
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Server error");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url('https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1600&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <Box sx={{ position: "relative", zIndex: 2, width: 400 }}>
        <Paper
          elevation={4}
          sx={{ p: 4, borderRadius: 3, textAlign: "center", backgroundColor: "rgba(255,255,255,0.9)" }}
        >
          <Typography variant="h5" gutterBottom>Sign Up</Typography>

          <Box component="form" onSubmit={handleSignUp}>
            <TextField fullWidth label="Full Name" margin="normal" value={name} onChange={(e) => setName(e.target.value)} />
            <TextField fullWidth label="Phone Number" margin="normal" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <TextField fullWidth label="Email" margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
            <TextField fullWidth type="password" label="Password" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />

            {error && <Typography color="error" variant="body2">{error}</Typography>}

            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Sign Up</Button>
          </Box>

          <Typography variant="body2" sx={{ mt: 2 }}>
            Already have an account?{" "}
            <Link component="button" variant="body2" onClick={() => navigate("/login")}>Login</Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

export default SignUp;
