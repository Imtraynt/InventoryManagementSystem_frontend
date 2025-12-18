import React from 'react';
import { 
  Box, Typography, Paper, Button, TextField, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, MenuItem, Select, IconButton 
} from '@mui/material';
import { Group, Info, Edit, Delete, Add } from '@mui/icons-material';

const DepartmentList = () => {
  const departments = [
    { name: 'HR', manager: 'Marin', description: 'Human Resource', assets: 3, color: 'blue' },
    { name: 'A&F', manager: 'Kimleng', description: 'Accounting and Finance', assets: 6, color: 'blue' },
  ];

  return (
    <Box>
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" fontWeight="bold">Departments</Typography>
          <Button 
            variant="contained" 
            startIcon={<Add />}
            sx={{ bgcolor: '#28a745', '&:hover': { bgcolor: '#218838' }, textTransform: 'none' }}
          >
            Add Department
          </Button>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">Show</Typography>
            <Select size="small" defaultValue={10} sx={{ height: 30 }}>
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={25}>25</MenuItem>
            </Select>
            <Typography variant="body2">entries</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">Search:</Typography>
            <TextField size="small" variant="outlined" sx={{ '& .MuiInputBase-root': { height: 30 } }} />
          </Box>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Department Name</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Manager</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Description</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Total asset</TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {departments.map((dept, index) => (
                <TableRow key={index}>
                  <TableCell sx={{ color: '#3f51b5', fontWeight: 'bold' }}>{dept.name}</TableCell>
                  <TableCell>{dept.manager}</TableCell>
                  <TableCell>{dept.description}</TableCell>
                  <TableCell>{dept.assets}</TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                      <IconButton size="small" sx={{ bgcolor: '#333', color: 'white', borderRadius: 1, '&:hover': {bgcolor: '#555'} }}><Group fontSize="inherit" /></IconButton>
                      <IconButton size="small" sx={{ bgcolor: '#333', color: 'white', borderRadius: 1, '&:hover': {bgcolor: '#555'} }}><Info fontSize="inherit" /></IconButton>
                      <IconButton size="small" sx={{ bgcolor: '#28a745', color: 'white', borderRadius: 1, '&:hover': {bgcolor: '#218838'} }}><Edit fontSize="inherit" /></IconButton>
                      <IconButton size="small" sx={{ bgcolor: '#dc3545', color: 'white', borderRadius: 1, '&:hover': {bgcolor: '#c82333'} }}><Delete fontSize="inherit" /></IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="caption" color="textSecondary">Showing 1 to 2 of 2 entries</Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
             <Button disabled size="small" sx={{ textTransform: 'none' }}>Previous</Button>
             <Button variant="outlined" size="small" sx={{ minWidth: 30, p: 0, bgcolor: '#eee' }}>1</Button>
             <Button disabled size="small" sx={{ textTransform: 'none' }}>Next</Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default DepartmentList;