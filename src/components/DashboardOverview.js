import React from 'react';
import { Box, Typography, Grid, Paper, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { FilterList } from '@mui/icons-material';

const DashboardOverview = () => {
  const stats = [
    { label: 'Monthly Entry', value: '55478.00' },
    { label: 'Transactions', value: '0' },
    { label: 'Departments', value: '2' },
    { label: 'Users', value: '0' },
    { label: 'Present', value: '0' },
    { label: 'Inventory', value: '0' },
    { label: 'Inventory Alert', value: '0' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" color="primary" fontWeight="bold">Hi, welcome back!</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="textSecondary">Tuesday - July 04 2023, 11:02 AM</Typography>
          <Button startIcon={<FilterList />} variant="contained" sx={{ bgcolor: '#222' }}>Filter by Months</Button>
        </Box>
      </Box>

      <Grid container spacing={2} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
               <Box sx={{ width: 40, height: 40, bgcolor: '#fff5f5', borderRadius: 1 }} />
               <Box>
                 <Typography variant="caption" color="textSecondary">{stat.label}</Typography>
                 <Typography variant="h6" fontWeight="bold">{stat.value}</Typography>
               </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <TableContainer component={Paper}>
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', bgcolor: '#f0f4f8' }}>
          <Typography fontWeight="bold">Latest Transactions</Typography>
          <Typography variant="caption" color="primary">Showing 10 Transactions</Typography>
        </Box>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>TRANSACTION CODE</TableCell>
              <TableCell>Item Name</TableCell>
              <TableCell>QUANTITY</TableCell>
              <TableCell>From Department</TableCell>
              <TableCell>To Department</TableCell>
              <TableCell>Performed By</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>July403-920-887</TableCell>
              <TableCell>PISOWIFI Case (red)</TableCell>
              <TableCell>1</TableCell>
              <TableCell>HRA</TableCell>
              <TableCell>Finance</TableCell>
              <TableCell>Marin</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default DashboardOverview;