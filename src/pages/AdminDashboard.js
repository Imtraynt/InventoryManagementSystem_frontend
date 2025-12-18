import React, { useState } from 'react';
import { Box, Typography, IconButton, Paper } from '@mui/material';
import { Notifications, DarkMode, AccountCircle, Menu } from '@mui/icons-material';
import Sidebar from '../components/Sidebar';
import UserList from '../components/UserList';
import UserForm from '../components/UserForm';
import DashboardOverview from '../components/DashboardOverview';
import DepartmentList from '../components/DepartmentList';

const AdminDashboard = ({ onLogout }) => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [userView, setUserView] = useState('list');
  const [selectedUser, setSelectedUser] = useState(null);

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <DashboardOverview />;
      
      case 'users':
        if (userView === 'add') return <UserForm mode="add" onBack={() => setUserView('list')} />;
        if (userView === 'update') return <UserForm mode="update" userData={selectedUser} onBack={() => setUserView('list')} />;
        return (
          <UserList 
            onAddUser={() => setUserView('add')} 
            onUpdateUser={(user) => {
              setSelectedUser(user);
              setUserView('update');
            }} 
          />
        );

      case 'departments':
        return <DepartmentList />;

      case 'inventory':
        return <Box sx={{ p: 2 }}><Typography variant="h5">Inventory Coming Soon...</Typography></Box>;

      case 'maintenance':
        return <Box sx={{ p: 2 }}><Typography variant="h5">Maintenance Coming Soon...</Typography></Box>;

      case 'settings':
        return <Box sx={{ p: 2 }}><Typography variant="h5">Settings Coming Soon...</Typography></Box>;

      default:
        return <DashboardOverview />;
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Sidebar 
        onLogout={onLogout} 
        onSelectMenu={(menu) => {
          setActiveMenu(menu);
          setUserView('list'); // Reset sub-views when changing tabs
        }} 
        activeMenu={activeMenu} 
      />

      <Box sx={{ flexGrow: 1 }}>
        {/* Header */}
        <Paper elevation={0} sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #ddd', borderRadius: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Menu />
            <Typography variant="h6" fontWeight="bold">System Administrator</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton><Notifications /></IconButton>
            <IconButton><DarkMode /></IconButton>
            <IconButton><AccountCircle /></IconButton>
          </Box>
        </Paper>

        <Box sx={{ p: 4 }}>
          {renderContent()}
        </Box>
      </Box>
    </Box>
  );
};

export default AdminDashboard;