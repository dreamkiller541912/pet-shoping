import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PetsIcon from "@mui/icons-material/Pets";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar({ cart, user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide Navbar on login and signup pages
  if (location.pathname === "/login" || location.pathname === "/signup") {
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem("user"); // clear saved user/admin
    setUser(null); // reset state
    navigate("/login"); // redirect to login page
  };

  return (
    <AppBar position="sticky" sx={{ bgcolor: "primary.main" }}>
      <Toolbar>
        {/* Logo + Title */}
        <IconButton edge="start" color="inherit" onClick={() => navigate("/")}>
          <PetsIcon fontSize="large" />
        </IconButton>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Pet Shop 🐾
        </Typography>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          {/* If admin, show only admin routes */}
          {user?.role === "admin" ? (
            <>
              <Button color="inherit" onClick={() => navigate("/admin")}>
                Admin Dashboard
              </Button>
              <Typography variant="body1" sx={{ mr: 2 }}>
                👋 Welcome, {user.name || user.email}
              </Typography>
              <Button
                color="inherit"
                onClick={handleLogout}
                sx={{
                  fontWeight: "bold",
                  bgcolor: "rgba(255,255,255,0.1)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                }}
              >
                Logout
              </Button>
            </>
          ) : !user ? (
            // Guest user - show login/signup
            <>
              <Button color="inherit" onClick={() => navigate("/")}>
                Home
              </Button>
              <Button color="inherit" onClick={() => navigate("/shop")}>
                Shop
              </Button>
              <Button color="inherit" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate("/signup")}>
                Sign Up
              </Button>
              
            </>
          ) : (
            // Normal logged-in user
            <>
              <Button color="inherit" onClick={() => navigate("/")}>
                Home
              </Button>
              <Button color="inherit" onClick={() => navigate("/shop")}>
                Shop
              </Button>
              <Typography variant="body1" sx={{ mr: 2 }}>
                👋 Welcome, {user.name || user.email}
              </Typography>
               <Button color="inherit" onClick={() => navigate("/orderhistory")}>
                My Orders
              </Button>
              <Button
                color="inherit"
                onClick={handleLogout}
                sx={{
                  fontWeight: "bold",
                  bgcolor: "rgba(255,255,255,0.1)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                }}
              >
                Logout
              </Button>

              {/* Cart Button */}
              <IconButton color="inherit" onClick={() => navigate("/cart")} sx={{ ml: 2 }}>
                <ShoppingCartIcon />
                {cart?.length > 0 && (
                  <Typography
                    variant="caption"
                    sx={{
                      bgcolor: "red",
                      color: "white",
                      borderRadius: "50%",
                      px: 0.6,
                      position: "absolute",
                      fontSize: "0.7rem",
                      top: 10,
                      right: 8,
                    }}
                  >
                    {cart.length}
                  </Typography>
                )}
              </IconButton>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
