import { getStoredData, setStoredData, mockUsers } from './mockData';
import { API_CONFIG, getApiUrl } from '../config/api';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to check if backend is available
const isBackendAvailable = async () => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
    
    const response = await fetch(getApiUrl(API_CONFIG.HEALTH_ENDPOINT), {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    clearTimeout(timeoutId);
    return response.ok;
  } catch (error) {
    console.log('Backend not available, using mock data:', error.message);
    return false;
  }
};

// Helper function to make API calls with timeout and fallback
const apiCall = async (endpoint, options = {}) => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
    
    const response = await fetch(getApiUrl(endpoint), {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Request timeout - backend may be unavailable');
    }
    throw error;
  }
};

export const fetchUsers = async () => {
  try {
    // First, try to fetch from backend
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Fetching users from backend...');
      const users = await apiCall('/users');
      return users;
    }
  } catch (error) {
    console.log('Backend fetch failed, falling back to mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Using mock data for users');
  await delay(300); // Reduced delay for mock data
  const users = getStoredData('users') || mockUsers;
  return users;
};

export const createUser = async (userData) => {
  try {
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Creating user via backend...');
      const newUser = await apiCall('/users', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
      return newUser;
    }
  } catch (error) {
    console.log('Backend create failed, using mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Creating user with mock data');
  await delay(300);
  const users = getStoredData('users') || [];
  
  // Check for duplicate email or username
  const existingUser = users.find(user => 
    user.email === userData.email || user.username === userData.username
  );
  
  if (existingUser) {
    throw new Error('User with this email or username already exists');
  }
  
  const newUser = {
    _id: Date.now().toString(),
    ...userData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  const updatedUsers = [newUser, ...users];
  setStoredData('users', updatedUsers);
  return newUser;
};

export const updateUser = async (id, userData) => {
  try {
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Updating user via backend...');
      const updatedUser = await apiCall(`/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(userData),
      });
      return updatedUser;
    }
  } catch (error) {
    console.log('Backend update failed, using mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Updating user with mock data');
  await delay(300);
  const users = getStoredData('users') || [];
  const userIndex = users.findIndex(user => user._id === id);
  
  if (userIndex === -1) {
    throw new Error('User not found');
  }
  
  // Check for duplicate email or username (excluding current user)
  const existingUser = users.find(user => 
    user._id !== id && (user.email === userData.email || user.username === userData.username)
  );
  
  if (existingUser) {
    throw new Error('User with this email or username already exists');
  }
  
  const updatedUser = {
    ...users[userIndex],
    ...userData,
    updatedAt: new Date().toISOString()
  };
  
  users[userIndex] = updatedUser;
  setStoredData('users', users);
  return updatedUser;
};

export const deleteUser = async (id) => {
  try {
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Deleting user via backend...');
      const result = await apiCall(`/users/${id}`, {
        method: 'DELETE',
      });
      return result;
    }
  } catch (error) {
    console.log('Backend delete failed, using mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Deleting user with mock data');
  await delay(200);
  const users = getStoredData('users') || [];
  const filteredUsers = users.filter(user => user._id !== id);
  
  if (filteredUsers.length === users.length) {
    throw new Error('User not found');
  }
  
  setStoredData('users', filteredUsers);
  return { message: 'User deleted successfully' };
};

// Get a single user by ID
export const fetchUserById = async (id) => {
  try {
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Fetching user by ID via backend...');
      const user = await apiCall(`/users/${id}`);
      return user;
    }
  } catch (error) {
    console.log('Backend fetch by ID failed, using mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Fetching user by ID with mock data');
  await delay(200);
  const users = getStoredData('users') || mockUsers;
  const user = users.find(u => u._id === id);
  
  if (!user) {
    throw new Error('User not found');
  }
  
  return user;
};
