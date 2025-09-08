// src/admin/OrderManagement.js
import React, { useState } from "react";
import { Box, Typography, Table, TableHead, TableRow, TableCell, TableBody, Button, Paper } from "@mui/material";

function OrderManagement() {
  const [orders, setOrders] = useState([
    { id: 1, customer: "John", total: 1200, status: "Pending" },
    { id: 2, customer: "Alice", total: 800, status: "Shipped" },
  ]);

  const updateStatus = (id, status) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>Manage Orders</Typography>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell>{o.id}</TableCell>
                <TableCell>{o.customer}</TableCell>
                <TableCell>₹{o.total}</TableCell>
                <TableCell>{o.status}</TableCell>
                <TableCell>
                  <Button onClick={() => updateStatus(o.id, "Shipped")}>Mark Shipped</Button>
                  <Button color="success" onClick={() => updateStatus(o.id, "Delivered")}>Mark Delivered</Button>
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
