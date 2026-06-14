// src/services/userService.js
import api from '../utils/api';



const getUserProfile = async () => {
  try {
    const response = await api.get(`/api/user/profile`);
    return response.data; // Return user profile data

  } catch (error) {
    console.error('Error fetching user profile:', error.response ? error.response.data : error.message);
    throw error; // Re-throw error for component to handle
  }
};

const userService = {
  getUserProfile,
};

export default userService;