import React from "react";
import { Box, Typography, Grid, Card, CardContent, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Cat", description: "All cat products 🐱", path: "/cat-food" },
  { name: "Dog", description: "All dog products 🐶", path: "/dog-food" },
  { name: "Fish", description: "Aquatic pets 🐠", path: "/fish-food" },
  { name: "Bird", description: "Bird supplies 🐦", path: "/bird-food" },
];

function Shop() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        mt: 0,
        px: 2,
        py: 10,
        minHeight: "100vh",
        backgroundImage: `url('https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1470&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        color: "#fff",
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0,0,0,0.6)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        {/* Logo */}
        <Box sx={{ mb: 4, opacity: 0.9 }}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Paw_icon.svg/1200px-Paw_icon.svg.png"
            alt="Pet Shop Logo"
            style={{ width: 120, height: 120 }}
          />
        </Box>

        <Typography variant="h3" gutterBottom sx={{ fontWeight: "bold" }}>
          Welcome to Pet Shop
        </Typography>
        <Typography variant="h6" gutterBottom sx={{ mb: 6 }}>
          Choose a category to start shopping
        </Typography>

        <Grid container spacing={4} sx={{ justifyContent: "center" }}>
          {categories.map((cat) => (
            <Grid item xs={12} sm={6} md={3} key={cat.name}>
              <Card
                elevation={6}
                sx={{
                  textAlign: "center",
                  p: 3,
                  cursor: "pointer",
                  "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
                  backgroundColor: "rgba(255,255,255,0.85)",
                  color: "#000",
                  borderRadius: 3,
                  minHeight: 220,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <CardContent>
                  <Typography variant="h5" sx={{ fontWeight: "600", mb: 2 }}>
                    {cat.name}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 3 }}>
                    {cat.description}
                  </Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    fullWidth
                    onClick={() => navigate(cat.path)}
                    sx={{
                      borderRadius: 2,
                      py: 1.5,
                      fontWeight: "bold",
                    }}
                  >
                    Shop {cat.name}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Shop;
