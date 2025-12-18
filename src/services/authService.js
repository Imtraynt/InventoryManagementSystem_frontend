// src/services/authService.js
const authService = {
  login: async (email, password) => {
    // Temporary hardcoded login (replace later with API)
    if (email === 'admin@group1.com' && password === '12345') {
      const userData = { email, role: 'admin' };
      localStorage.setItem('user', JSON.stringify(userData));
      return userData;
    } else if (email === 'user@group1.com' && password === '12345') {
      const userData = { email, role: 'user' };
      localStorage.setItem('user', JSON.stringify(userData));
      return userData;
    }
    return null; // Login failed
  },

  logout: () => {
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

export default authService;
