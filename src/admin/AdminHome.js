import React from "react";
import { Box, Typography, Grid, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CategoryIcon from "@mui/icons-material/Category";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ListAltIcon from "@mui/icons-material/ListAlt";

function AdminHome() {
  const navigate = useNavigate();

  const sections = [
    { title: "Users", path: "/users", color: "secondary", icon: <PeopleIcon /> },
    { title: "Products", path: "/products", color: "success", icon: <ShoppingCartIcon /> },
    { title: "Categories", path: "/categories", color: "warning", icon: <CategoryIcon /> },
    { title: "Reports", path: "/reports", color: "info", icon: <AssessmentIcon /> },
    { title: "Orders", path: "/orders", color: "error", icon: <ListAltIcon /> },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: 4,
        backgroundImage: `url('https://images.unsplash.com/photo-1616627989861-f2d59a6b1e4f?auto=format&fit=crop&w=1470&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        color: "#fff",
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
          bgcolor: "rgba(0,0,0,0.6)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
          Admin Dashboard 🛠️
        </Typography>

        <Grid container spacing={3} sx={{ mt: 4, justifyContent: "center" }}>
          {sections.map((section, index) => (
            <Grid item key={index}>
              <Button
                variant="contained"
                color={section.color}
                size="large"
                startIcon={section.icon}
                sx={{
                  minWidth: 220,
                  borderRadius: 3,
                  fontWeight: "bold",
                  py: 1.5,
                  boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                }}
                onClick={() => navigate("/admin" + section.path)}
              >
                {section.title}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default AdminHome;
