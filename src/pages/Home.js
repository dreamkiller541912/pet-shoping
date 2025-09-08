import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        mt: 0,
        px: 4,
        py: 6,
        minHeight: "100vh",
        backgroundImage:
          "url('https://img.freepik.com/free-photo/pet-accessories-still-life-concept-with-copy-space_23-2148982349.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Overlay for readability */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0,0,0,0.4)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <Typography variant="h3" gutterBottom color="white">
          Welcome to Pet Shop 🐾
        </Typography>
        <Typography variant="h6" gutterBottom color="white">
          Login or Sign Up to start shopping for your pets!
        </Typography>

        <Grid
          container
          spacing={4}
          sx={{ mt: 4, justifyContent: "center" }}
        >
          {/* Login Card */}
          <Grid item xs={12} sm={6} md={4}>
            <Card
              elevation={6}
              sx={{
                textAlign: "center",
                p: 2,
                backdropFilter: "blur(6px)",
                bgcolor: "rgba(255,255,255,0.9)",
                "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
              }}
            >
              <CardMedia
                component="img"
                height="160"
                image="https://cdn-icons-png.flaticon.com/512/3069/3069172.png"
                alt="Login"
                sx={{ objectFit: "contain", mb: 2 }}
              />
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Login
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Already have an account? Login to start shopping.
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => navigate("/login")}
                >
                  Go to Login
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Sign Up Card */}
          <Grid item xs={12} sm={6} md={4}>
            <Card
              elevation={6}
              sx={{
                textAlign: "center",
                p: 2,
                backdropFilter: "blur(6px)",
                bgcolor: "rgba(255,255,255,0.9)",
                "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
              }}
            >
              <CardMedia
                component="img"
                height="160"
                image="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
                alt="Sign Up"
                sx={{ objectFit: "contain", mb: 2 }}
              />
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Sign Up
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  New here? Create an account to start shopping for your pets.
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => navigate("/signup")}
                >
                  Go to Sign Up
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default Home;
