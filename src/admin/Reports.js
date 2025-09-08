// src/admin/Reports.js
import React from "react";
import { Box, Typography, Paper } from "@mui/material";

function Reports() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>Reports</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography variant="body1">
          📊 Here you can generate sales, revenue, and user reports.
        </Typography>
      </Paper>
    </Box>
  );
}

export default Reports;
