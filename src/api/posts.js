import { getStoredData, setStoredData, mockPosts } from './mockData';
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

export const fetchPosts = async () => {
  try {
    // First, try to fetch from backend
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Fetching posts from backend...');
      const posts = await apiCall('/posts');
      return posts;
    }
  } catch (error) {
    console.log('Backend fetch failed, falling back to mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Using mock data for posts');
  await delay(300); // Reduced delay for mock data
  const posts = getStoredData('posts') || mockPosts;
  return posts;
};

export const createPost = async (postData) => {
  try {
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Creating post via backend...');
      const newPost = await apiCall('/posts', {
        method: 'POST',
        body: JSON.stringify(postData),
      });
      return newPost;
    }
  } catch (error) {
    console.log('Backend create failed, using mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Creating post with mock data');
  await delay(300);
  const posts = getStoredData('posts') || [];
  const newPost = {
    _id: Date.now().toString(),
    ...postData,
    userId: parseInt(postData.userId),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  const updatedPosts = [newPost, ...posts];
  setStoredData('posts', updatedPosts);
  return newPost;
};

export const updatePost = async (id, postData) => {
  try {
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Updating post via backend...');
      const updatedPost = await apiCall(`/posts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(postData),
      });
      return updatedPost;
    }
  } catch (error) {
    console.log('Backend update failed, using mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Updating post with mock data');
  await delay(300);
  const posts = getStoredData('posts') || [];
  const postIndex = posts.findIndex(post => post._id === id);
  
  if (postIndex === -1) {
    throw new Error('Post not found');
  }
  
  const updatedPost = {
    ...posts[postIndex],
    ...postData,
    userId: parseInt(postData.userId),
    updatedAt: new Date().toISOString()
  };
  
  posts[postIndex] = updatedPost;
  setStoredData('posts', posts);
  return updatedPost;
};

export const deletePost = async (id) => {
  try {
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Deleting post via backend...');
      const result = await apiCall(`/posts/${id}`, {
        method: 'DELETE',
      });
      return result;
    }
  } catch (error) {
    console.log('Backend delete failed, using mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Deleting post with mock data');
  await delay(200);
  const posts = getStoredData('posts') || [];
  const filteredPosts = posts.filter(post => post._id !== id);
  
  if (filteredPosts.length === posts.length) {
    throw new Error('Post not found');
  }
  
  setStoredData('posts', filteredPosts);
  return { message: 'Post deleted successfully' };
};

// Get a single post by ID
export const fetchPostById = async (id) => {
  try {
    const backendAvailable = await isBackendAvailable();
    
    if (backendAvailable) {
      console.log('Fetching post by ID via backend...');
      const post = await apiCall(`/posts/${id}`);
      return post;
    }
  } catch (error) {
    console.log('Backend fetch by ID failed, using mock data:', error.message);
  }
  
  // Fallback to mock data
  console.log('Fetching post by ID with mock data');
  await delay(200);
  const posts = getStoredData('posts') || mockPosts;
  const post = posts.find(p => p._id === id);
  
  if (!post) {
    throw new Error('Post not found');
  }
  
  return post;
};
