import { Routes, Route } from 'react-router-dom';
import { Box, Container } from '@chakra-ui/react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import PostsList from './components/PostsList';
import PostDetail from './components/PostDetail';
import UsersList from './components/UsersList';
import UserDetail from './components/UserDetail';
import CreatePost from './components/CreatePost';
import CreateUser from './components/CreateUser';
import ErrorBoundary from './components/ErrorBoundary';
import Admin from './components/Admin';

function App() {
  return (
    <ErrorBoundary>
      <Box minH="100vh" bg="gray.50">
        <Navigation />
        <Container maxW="container.xl" py={8}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts" element={<PostsList />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="/users" element={<UsersList />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/posts/create" element={<CreatePost />} />
            <Route path="/users/create" element={<CreateUser />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Container>
      </Box>
    </ErrorBoundary>
  );
}

export default App;
