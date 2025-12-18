import React, { useState, useEffect } from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Box, Typography, Avatar, Collapse, Divider } from '@mui/material';
import { Dashboard, People, Inventory, Settings, Business, ListAlt, Build, ExitToApp, ChevronRight, ExpandMore } from '@mui/icons-material';

const drawerWidth = 260;

const Sidebar = ({ onLogout, onSelectMenu, activeMenu }) => {
  // State to control if the dropdown is open
  const [openUsers, setOpenUsers] = useState(false);

  // This effect ensures the dropdown stays open if "users" is the active menu
  useEffect(() => {
    if (activeMenu === 'users') {
      setOpenUsers(true);
    }
  }, [activeMenu]);

  const handleUsersClick = () => {
    setOpenUsers(!openUsers);
  };

  const getActiveStyle = (menuName) => ({
    backgroundColor: activeMenu === menuName ? '#FF6B35' : 'transparent',
    color: activeMenu === menuName ? 'white' : 'inherit',
    borderLeft: activeMenu === menuName ? '5px solid #fff' : '5px solid transparent',
    '&:hover': {
      backgroundColor: activeMenu === menuName ? '#FF6B35' : '#333',
    },
  });

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { 
          width: drawerWidth, 
          boxSizing: 'border-box', 
          backgroundColor: '#222', 
          color: 'white' 
        },
      }}
    >
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar src="https://via.placeholder.com/40" sx={{ border: '2px solid #555' }} />
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Administrator</Typography>
          <Typography variant="caption" sx={{ color: '#888' }}>Marin</Typography>
        </Box>
      </Box>

      <Typography variant="caption" sx={{ px: 3, py: 1, color: '#555', fontWeight: 'bold' }}>
        MAIN MENU
      </Typography>

      <List sx={{ flexGrow: 1 }}>
        {/* Dashboard */}
        <ListItem 
          button 
          onClick={() => onSelectMenu('dashboard')} 
          sx={getActiveStyle('dashboard')}
        >
          <ListItemIcon sx={{ color: 'white' }}><Dashboard /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>

        {/* Users & Groups - Parent Item */}
        <ListItem 
          button 
          onClick={handleUsersClick}
          sx={{
            '&:hover': { backgroundColor: '#333' },
            // Parent stays slightly highlighted if a child is active
            backgroundColor: activeMenu === 'users' ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
          }}
        >
          <ListItemIcon sx={{ color: 'white' }}><People /></ListItemIcon>
          <ListItemText primary="Users & Groups" />
          {openUsers ? <ExpandMore /> : <ChevronRight />}
        </ListItem>

        {/* Dropdown Items for Users */}
        <Collapse in={openUsers} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem 
              button 
              sx={{ 
                pl: 4, 
                ...getActiveStyle('users'),
                height: '45px'
              }} 
              onClick={() => onSelectMenu('users')}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: '35px' }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'white' }} />
              </ListItemIcon>
              <ListItemText primary="Users List" primaryTypographyProps={{ fontSize: '0.85rem' }} />
            </ListItem>
          </List>
        </Collapse>

        {/* Departments */}
        <ListItem 
          button 
          onClick={() => onSelectMenu('departments')}
          sx={getActiveStyle('departments')}
        >
          <ListItemIcon sx={{ color: 'white' }}><Business /></ListItemIcon>
          <ListItemText primary="Departments" />
        </ListItem>

        {/* Inventory */}
        <ListItem 
          button 
          onClick={() => onSelectMenu('inventory')}
          sx={getActiveStyle('inventory')}
        >
          <ListItemIcon sx={{ color: 'white' }}><Inventory /></ListItemIcon>
          <ListItemText primary="Inventory" />
        </ListItem>

        {/* Maintenance */}
        <ListItem 
          button 
          onClick={() => onSelectMenu('maintenance')}
          sx={getActiveStyle('maintenance')}
        >
          <ListItemIcon sx={{ color: 'white' }}><Build /></ListItemIcon>
          <ListItemText primary="Maintenance" />
        </ListItem>

        {/* System Settings */}
        <ListItem 
          button 
          onClick={() => onSelectMenu('settings')}
          sx={getActiveStyle('settings')}
        >
          <ListItemIcon sx={{ color: 'white' }}><Settings /></ListItemIcon>
          <ListItemText primary="System Settings" />
        </ListItem>
      </List>

      <Divider sx={{ bgcolor: '#333' }} />
      <ListItem button onClick={onLogout} sx={{ color: '#888', mb: 2 }}>
        <ListItemIcon sx={{ color: '#888' }}><ExitToApp /></ListItemIcon>
        <ListItemText primary="Log out" />
      </ListItem>
    </Drawer>
  );
};

export default Sidebar;