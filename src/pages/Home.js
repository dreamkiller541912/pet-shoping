import React from "react";
import { Box, Typography, Grid, Card, CardContent, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{ mt: 5, px: 4 }}>
      <Typography variant="h3" align="center" gutterBottom>
        Welcome to Pet Shop 🐾
      </Typography>
      <Typography variant="h6" align="center" gutterBottom>
        Login or Sign Up to start shopping for your pets!
      </Typography>

      <Grid container spacing={4} sx={{ mt: 4, justifyContent: "center" }}>
        {/* Login Card */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            elevation={4}
            sx={{
              textAlign: "center",
              p: 3,
              "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
            }}
          >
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
            elevation={4}
            sx={{
              textAlign: "center",
              p: 3,
              "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
            }}
          >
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
  );
}

export default Home;
