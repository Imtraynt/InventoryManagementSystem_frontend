import React from 'react';
import { Box, Typography, Paper, Button, TextField, Grid, Checkbox, Table, TableBody, TableCell, TableHead, TableRow, TableContainer } from '@mui/material';

const UserForm = ({ mode, userData, onBack }) => {
  const isUpdate = mode === 'update';
  const roles = ['Users', 'Departments', 'Inventory', 'Transaction', 'Maintenance'];

  return (
    <Box>
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" fontWeight="bold">
            {isUpdate ? 'Update User Info' : 'Add User'}
          </Typography>
          <Button variant="contained" size="small" sx={{ bgcolor: '#222' }} onClick={onBack}>Back</Button>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="User Name" variant="outlined" size="small" defaultValue={userData?.firstName || ''} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Email" variant="outlined" size="small" defaultValue={userData?.email || ''} />
          </Grid>
          {!isUpdate && (
            <>
              <Grid item xs={12} md={6}>
                <TextField fullWidth type="password" label="Password" variant="outlined" size="small" />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField fullWidth type="password" label="Confirm Password" variant="outlined" size="small" />
              </Grid>
            </>
          )}
        </Grid>

        <Typography variant="subtitle1" sx={{ mt: 4, mb: 2, fontWeight: 'bold' }}>Assign Role</Typography>
        <TableContainer>
          <Table size="small">
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell>Module</TableCell>
                <TableCell align="center">Read</TableCell>
                <TableCell align="center">Write</TableCell>
                <TableCell align="center">Execute</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {roles.map((role) => (
                <TableRow key={role}>
                  <TableCell>{role}</TableCell>
                  <TableCell align="center"><Checkbox size="small" /></TableCell>
                  <TableCell align="center"><Checkbox size="small" /></TableCell>
                  <TableCell align="center"><Checkbox size="small" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Button variant="contained" sx={{ mt: 4, bgcolor: '#28a745', '&:hover': { bgcolor: '#218838' } }}>
          {isUpdate ? 'Update User' : 'Add User'}
        </Button>
      </Paper>
    </Box>
  );
};

export default UserForm;