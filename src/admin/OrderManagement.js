import React, { useState, useEffect } from "react";
import { Box, Typography, Table, TableHead, TableRow, TableCell, TableBody, Button, Paper } from "@mui/material";
import axios from "axios";

function OrderManagement() {
  const [orders, setOrders] = useState([]);

  // Get admin token from localStorage (stored after login)
  const token = localStorage.getItem("token");

  // Fetch all orders from backend
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status (Shipped / Delivered)
  const updateStatus = async (id, status) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/orders/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update state locally
      setOrders(orders.map(o => (o._id === id ? res.data : o)));
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        Manage Orders
      </Typography>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.map(order => (
              <TableRow key={order._id}>
                <TableCell>{order._id}</TableCell>

                <TableCell>
                  {order.items.map((item, idx) => (
                    <div key={idx}>
                      {item.name} x {item.quantity} (₹{item.price})
                    </div>
                  ))}
                </TableCell>

                <TableCell>₹{order.totalPrice}</TableCell>
                <TableCell>{order.status}</TableCell>

                <TableCell>
                  {order.status !== "Shipped" && (
                    <Button onClick={() => updateStatus(order._id, "Shipped")}>
                      Mark Shipped
                    </Button>
                  )}
                  {order.status !== "Delivered" && (
                    <Button color="success" onClick={() => updateStatus(order._id, "Delivered")}>
                      Mark Delivered
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}

export default OrderManagement;
