// src/admin/UserManagement.js
import React, { useState } from "react";
import {
  Box, Typography, TextField, Button, Table, TableHead,
  TableRow, TableCell, TableBody, Paper
} from "@mui/material";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });

  const handleAdd = () => {
    if (!form.name || !form.email) return;
    setUsers([...users, { id: Date.now(), ...form }]);
    setForm({ name: "", email: "" });
  };

  const handleDelete = (id) => setUsers(users.filter(u => u.id !== id));

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>Manage Users</Typography>
      <Paper sx={{ p: 3, mb: 3 }}>
        <TextField
          label="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          sx={{ mr: 2 }}
        />
        <TextField
          label="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          sx={{ mr: 2 }}
        />
        <Button variant="contained" onClick={handleAdd}>Add User</Button>
      </Paper>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((u) => (
            <TableRow key={u.id}>
              <TableCell>{u.name}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>
                <Button color="error" onClick={() => handleDelete(u.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}

export default UserManagement;
