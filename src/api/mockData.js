// Mock data for the application
export const mockPosts = [
  {
    _id: '1',
    title: 'Getting Started with React',
    body: 'React is a powerful JavaScript library for building user interfaces. In this post, we\'ll explore the basics of React and how to get started with your first component.',
    userId: 1,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    _id: '2',
    title: 'Understanding MongoDB',
    body: 'MongoDB is a popular NoSQL database that stores data in flexible, JSON-like documents. Learn how to work with MongoDB and integrate it with your applications.',
    userId: 2,
    createdAt: '2024-01-16T14:30:00Z',
    updatedAt: '2024-01-16T14:30:00Z'
  },
  {
    _id: '3',
    title: 'Building REST APIs with Express',
    body: 'Express.js is a minimal and flexible Node.js web application framework. Discover how to build robust REST APIs using Express and best practices for API design.',
    userId: 1,
    createdAt: '2024-01-17T09:15:00Z',
    updatedAt: '2024-01-17T09:15:00Z'
  },
  {
    _id: '4',
    title: 'Modern CSS with Chakra UI',
    body: 'Chakra UI is a simple, modular and accessible component library that gives you the building blocks you need to build your React applications.',
    userId: 3,
    createdAt: '2024-01-18T16:45:00Z',
    updatedAt: '2024-01-18T16:45:00Z'
  },
  {
    _id: '5',
    title: 'State Management with TanStack Query',
    body: 'TanStack Query is a powerful data synchronization library for React. Learn how to manage server state efficiently and provide a great user experience.',
    userId: 2,
    createdAt: '2024-01-19T11:20:00Z',
    updatedAt: '2024-01-19T11:20:00Z'
  }
];

export const mockUsers = [
  {
    _id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    username: 'johndoe',
    phone: '+1234567890',
    website: 'https://johndoe.com',
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-10T08:00:00Z'
  },
  {
    _id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    username: 'janesmith',
    phone: '+0987654321',
    website: 'https://janesmith.com',
    createdAt: '2024-01-11T12:30:00Z',
    updatedAt: '2024-01-11T12:30:00Z'
  },
  {
    _id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    username: 'bobjohnson',
    phone: '+1122334455',
    createdAt: '2024-01-12T15:45:00Z',
    updatedAt: '2024-01-12T15:45:00Z'
  },
  {
    _id: '4',
    name: 'Alice Brown',
    email: 'alice@example.com',
    username: 'alicebrown',
    phone: '+1555666777',
    website: 'https://alicebrown.dev',
    createdAt: '2024-01-13T10:20:00Z',
    updatedAt: '2024-01-13T10:20:00Z'
  }
];

// Simulate localStorage for data persistence
const getStorageKey = (key) => `mern-blog-${key}`;

export const getStoredData = (key) => {
  try {
    const data = localStorage.getItem(getStorageKey(key));
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};

export const setStoredData = (key, data) => {
  try {
    localStorage.setItem(getStorageKey(key), JSON.stringify(data));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

// Initialize data if not exists
if (!getStoredData('posts')) {
  setStoredData('posts', mockPosts);
}

if (!getStoredData('users')) {
  setStoredData('users', mockUsers);
}
