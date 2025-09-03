import React from "react";
import { AppBar, Toolbar, Typography, Button, Badge } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar({ cart }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Pet Shop
        </Typography>
        <Button color="inherit" component={Link} to="/">Home</Button>
        <Button color="inherit" component={Link} to="/shop">Shop</Button>
        <Button color="inherit" component={Link} to="/cart">
          Cart <Badge badgeContent={cart.length} color="secondary" sx={{ ml: 1 }} />
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
