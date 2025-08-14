# Backend API Configuration

This frontend application is designed to work with a backend API, but will automatically fall back to mock data if the backend is unavailable.

## Configuration

### 1. Environment Variables

Create a `.env` file in your project root with the following variable:

```bash
VITE_API_URL=http://localhost:5000/api
```

**Default backend URL:** `http://localhost:5000/api`

### 2. Backend Requirements

Your backend should implement the following endpoints:

#### Health Check
- **GET** `/api/health` - Returns 200 OK if backend is running

#### Posts
- **GET** `/api/posts` - Fetch all posts
- **POST** `/api/posts` - Create a new post
- **PUT** `/api/posts/:id` - Update a post
- **DELETE** `/api/posts/:id` - Delete a post
- **GET** `/api/posts/:id` - Get a single post

#### Users
- **GET** `/api/users` - Fetch all users
- **POST** `/api/users` - Create a new user
- **PUT** `/api/users/:id` - Update a user
- **DELETE** `/api/users/:id` - Delete a user
- **GET** `/api/users/:id` - Get a single user

## How It Works

### 1. Backend First Approach
The application will always attempt to connect to your backend first:

1. **Health Check**: Sends a request to `/api/health` to verify backend availability
2. **API Calls**: If backend is available, all CRUD operations go through the backend
3. **Fallback**: If backend is unavailable or returns errors, automatically switches to mock data

### 2. Fallback to Mock Data
When the backend is unavailable:

- Data is stored in browser localStorage
- All CRUD operations work locally
- No network requests are made
- Console logs indicate when mock data is being used

### 3. Automatic Detection
The system automatically detects backend availability:

- **5-second timeout** for all API requests
- **Automatic fallback** if backend is unreachable
- **Seamless switching** between backend and mock data

## Development vs Production

### Development
- Default backend URL: `http://localhost:5000/api`
- Mock data fallback enabled
- Console logging for debugging

### Production
- Set `VITE_API_URL` to your production backend URL
- Mock data fallback still available as safety net
- Reduced console logging

## Testing Backend Connection

1. **Start your backend server** (e.g., on port 5000)
2. **Check browser console** for connection status
3. **Look for logs** like:
   - "Fetching posts from backend..." (backend available)
   - "Using mock data for posts" (fallback to mock)

## Troubleshooting

### Backend Not Connecting?
- Verify your backend server is running
- Check the URL in `VITE_API_URL`
- Ensure CORS is properly configured on your backend
- Check browser console for error messages

### Mock Data Not Working?
- Check browser localStorage
- Verify `src/api/mockData.js` has sample data
- Look for console errors

### Performance Issues?
- Mock data has reduced delays (300ms vs 800ms)
- Backend requests have 5-second timeout
- Consider adjusting timeout values in `src/config/api.js`

## Customization

You can modify the API configuration in `src/config/api.js`:

```javascript
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  TIMEOUT: 5000, // Adjust timeout as needed
  HEALTH_ENDPOINT: '/health', // Change health check endpoint
};
```

## Example Backend Response Format

### Posts
```json
{
  "_id": "1",
  "title": "Post Title",
  "body": "Post content...",
  "userId": 1,
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

### Users
```json
{
  "_id": "1",
  "name": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "phone": "+1234567890",
  "website": "https://johndoe.com",
  "createdAt": "2024-01-10T08:00:00Z",
  "updatedAt": "2024-01-10T08:00:00Z"
}
```
