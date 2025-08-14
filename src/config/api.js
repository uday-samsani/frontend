// API Configuration
// You can modify these values to point to your backend

export const API_CONFIG = {
  // Base URL for your backend API
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  
  // Timeout for API requests (in milliseconds)
  TIMEOUT: 5000,
  
  // Health check endpoint to verify backend availability
  HEALTH_ENDPOINT: '/health',
  
  // API endpoints
  ENDPOINTS: {
    POSTS: '/posts',
    USERS: '/users',
  }
};

// Helper function to get full API URL
export const getApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Helper function to check if we're in development mode
export const isDevelopment = () => {
  return import.meta.env.DEV;
};
