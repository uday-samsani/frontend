# MERN Blog Application - Frontend

A modern React blog application built with Vite, Chakra UI, and TanStack Query. This is a frontend-only application that uses mock data and localStorage for data persistence.

## Features

- **Posts Management**: Create, read, update, and delete blog posts
- **Users Management**: Manage user accounts with full CRUD operations
- **Modern UI**: Built with Chakra UI for a clean and responsive interface
- **Real-time Data**: Uses TanStack Query for efficient data management
- **Form Validation**: React Hook Form for robust form handling
- **Error Handling**: Comprehensive error states and loading indicators
- **Data Persistence**: Uses localStorage to persist data between sessions

## Tech Stack

- React 19
- Vite
- Chakra UI
- TanStack Query
- React Router DOM
- React Hook Form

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

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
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

## Mock Data

The application uses mock data that is:
- Stored in localStorage for persistence
- Simulated with network delays
- Includes validation and error handling
- Automatically initialized on first load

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

## Data Persistence

The application uses localStorage to persist data between sessions:
- Posts and users are stored in browser localStorage
- Data persists across browser sessions
- Mock API calls simulate real network requests
- All CRUD operations work with the persisted data

## Browser Compatibility

This application works in all modern browsers that support:
- ES6+ features
- localStorage API
- Fetch API (for future backend integration)

## Future Enhancements

The application is designed to easily integrate with a real backend:
- API functions can be updated to use real endpoints
- Mock data can be replaced with server responses
- localStorage can be replaced with server-side storage

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
