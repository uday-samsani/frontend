# MERN Blog Application - Frontend Setup Guide

## Quick Start

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

The application will run on `http://localhost:5173`

## Testing the Application

### 1. Test View (UI Components Demo)
Visit `http://localhost:5173/test` to see:
- All UI components working
- Loading states with Skeleton components
- Error states with Alert components
- Toast notifications
- Sample data display

### 2. Full Application Testing
1. **Home Page** (`/`): Overview and navigation
2. **Posts Page** (`/posts`): View, edit, and delete posts
3. **Users Page** (`/users`): View, edit, and delete users
4. **Create Post** (`/posts/create`): Add new posts with form validation
5. **Create User** (`/users/create`): Add new users with form validation

## Features Implemented

### ✅ UI States
- Loading states with Skeleton components
- Error states with Alert components
- Success notifications with Toast
- Form validation with error messages
- Responsive design

### ✅ CRUD Operations
- Create posts and users
- Read posts and users lists
- Update posts and users (modal forms)
- Delete posts and users (with confirmation)

### ✅ Navigation
- React Router setup
- Navigation between views
- URL-based routing
- Active route highlighting

### ✅ Data Management
- TanStack Query for data fetching
- Optimistic updates
- Error handling
- Loading states
- Cache invalidation
- localStorage persistence

### ✅ Form Handling
- React Hook Form integration
- Form validation
- Error display
- Loading states during submission

## Mock Data System

The application uses a sophisticated mock data system:

### Data Persistence
- All data is stored in browser localStorage
- Data persists across browser sessions
- No backend required for full functionality

### Mock API
- Simulates real network requests with delays
- Includes proper error handling
- Validates data before operations
- Maintains data consistency

### Sample Data
The application comes with pre-loaded sample data:
- 5 sample blog posts
- 4 sample users
- All with realistic content and metadata

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Project Structure

```
src/
├── api/              # Mock API functions
│   ├── posts.js      # Posts API with mock data
│   ├── users.js      # Users API with mock data
│   └── mockData.js   # Mock data and localStorage utilities
├── components/       # React components
│   ├── Home.jsx      # Home page component
│   ├── Navigation.jsx # Navigation component
│   ├── PostsList.jsx # Posts list with CRUD operations
│   ├── UsersList.jsx # Users list with CRUD operations
│   ├── CreatePost.jsx # Create post form
│   ├── CreateUser.jsx # Create user form
│   ├── TestView.jsx  # Test view for UI components
│   └── ErrorBoundary.jsx # Error boundary component
├── App.jsx           # Main app component
└── main.jsx          # Entry point
```

## Mock API Endpoints

### Posts
- `GET /api/posts` - Get all posts (simulated)
- `POST /api/posts` - Create new post (simulated)
- `PUT /api/posts/:id` - Update post (simulated)
- `DELETE /api/posts/:id` - Delete post (simulated)

### Users
- `GET /api/users` - Get all users (simulated)
- `POST /api/users` - Create new user (simulated)
- `PUT /api/users/:id` - Update user (simulated)
- `DELETE /api/users/:id` - Delete user (simulated)

## Technologies Used

### Frontend
- React 19
- Vite
- Chakra UI
- TanStack Query
- React Router DOM
- React Hook Form

## Data Flow

1. **Initialization**: Mock data is loaded from localStorage or initialized with sample data
2. **API Calls**: TanStack Query manages data fetching with simulated network delays
3. **State Management**: Data is cached and managed by TanStack Query
4. **Persistence**: All changes are automatically saved to localStorage
5. **UI Updates**: Components react to data changes with loading and error states

## Troubleshooting

### localStorage Issues
If you encounter localStorage errors:
1. Check browser console for errors
2. Ensure localStorage is enabled in your browser
3. Clear browser data if needed

### Performance Issues
The mock API includes intentional delays to simulate real network requests:
- Fetch operations: 800ms delay
- Create/Update operations: 500ms delay
- Delete operations: 300ms delay

### Data Reset
To reset all data to initial state:
1. Open browser developer tools
2. Go to Application/Storage tab
3. Clear localStorage for the domain
4. Refresh the page

## Future Backend Integration

The application is designed for easy backend integration:

1. **Replace Mock APIs**: Update API functions to use real endpoints
2. **Remove Delays**: Remove simulated network delays
3. **Update Data Flow**: Replace localStorage with server-side storage
4. **Add Authentication**: Implement user authentication and authorization

The application is now ready for development and testing!
