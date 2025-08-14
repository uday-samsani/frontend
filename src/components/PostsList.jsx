import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Box,
  Heading,
  Button,
  VStack,
  HStack,
  CardRoot,
  CardHeader,
  CardBody,
  Text,
  Skeleton,
  SkeletonText,
  Alert,
  Dialog,
  Field,
  Input,
  Textarea,
  Badge,
  Container,
  SimpleGrid,
  Separator,
  Icon,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { fetchPosts, updatePost, deletePost } from '../api/posts';
import { toast } from '../utils/toast';
import { isDevelopment } from '../config/api';

const PostsList = () => {
  const [editingPost, setEditingPost] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [dataSource, setDataSource] = useState('checking'); // 'backend', 'mock', 'checking'
  
  // This state tracks whether we're using backend data or mock data
  // It helps users understand the current data source and troubleshoot connection issues

  const queryClient = useQueryClient();

  // Fetch posts query
  const {
    data: posts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      try {
        // Try to detect if we're using backend or mock data
        const posts = await fetchPosts();
        
        // Check if posts have the expected structure from backend
        if (posts && posts.length > 0 && posts[0].hasOwnProperty('_id')) {
          // This could be either backend or mock data, but we'll assume backend if no error
          setDataSource('backend');
          console.log('✅ Posts loaded from backend');
        } else {
          setDataSource('mock');
          console.log('🟠 Posts loaded from mock data');
        }
        
        return posts;
      } catch (error) {
        console.log('❌ Error fetching posts, using mock data:', error.message);
        setDataSource('mock');
        // Return mock data as fallback
        const mockPosts = await fetchPosts();
        return mockPosts;
      }
    },
    retry: 1, // Only retry once to avoid delays
  });

  // Update post mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => updatePost(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Post updated successfully');
      setIsOpen(false);
      setEditingPost(null);
    },
    onError: (error) => {
      toast.error(`Failed to update post: ${error.message}`);
    },
  });

  // Delete post mutation
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Post deleted successfully');
    },
    onError: (error) => {
      toast.error(`Failed to delete post: ${error.message}`);
    },
  });

  const handleEdit = (post) => {
    setEditingPost(post);
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleUpdate = (formData) => {
    updateMutation.mutate({
      id: editingPost._id,
      data: formData,
    });
  };

  if (isLoading) {
    return (
      <Container maxW="container.xl" py={8}>
        <Heading mb={6}>Blog Posts</Heading>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
          {[...Array(6)].map((_, i) => (
            <CardRoot key={i} shadow="md">
              <CardHeader>
                <Skeleton height="20px" width="80%" mb={2} />
                <Skeleton height="16px" width="40%" />
              </CardHeader>
              <CardBody>
                <SkeletonText mt="4" lineClamp={3} spacing="4" />
                <HStack gap={2} mt={4}>
                  <Skeleton height="32px" width="60px" />
                  <Skeleton height="32px" width="60px" />
                </HStack>
              </CardBody>
            </CardRoot>
          ))}
        </SimpleGrid>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxW="container.xl" py={8}>
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Title>Error!</Alert.Title>
          <Alert.Description>
            Failed to load posts: {error.message}
          </Alert.Description>
        </Alert.Root>
      </Container>
    );
  }

  return (
    <Container maxW="container.xl" py={8}>
      <VStack gap={6} align="stretch">
        {/* Header */}
        <Box>
          <HStack justify="space-between" mb={4}>
            <Heading size="xl">Blog Posts</Heading>
            <Button as={RouterLink} to="/posts/create" colorPalette="blue" size="lg">
              Write New Post
            </Button>
          </HStack>
          <HStack gap={4} mb={2}>
            <Text color="gray.600" fontSize="lg">
              Discover amazing content from our community of developers
            </Text>
            {/* Data Source Status Indicator */}
            {isDevelopment() && (
              <Badge
                colorPalette={dataSource === 'backend' ? 'green' : dataSource === 'mock' ? 'orange' : 'gray'}
                size="sm"
                variant="subtle"
              >
                {dataSource === 'backend' ? '🟢 Backend' : dataSource === 'mock' ? '🟠 Mock Data' : '⏳ Checking...'}
              </Badge>
            )}
          </HStack>
        </Box>

        {/* Posts Grid */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
          {posts?.map((post) => (
            <CardRoot key={post._id} shadow="md" height="full" _hover={{ shadow: 'lg' }} transition="all 0.2s">
              <CardHeader>
                <VStack gap={3} align="stretch">
                  <HStack justify="space-between">
                    <Badge colorPalette="blue" size="sm">
                      User ID: {post.userId}
                    </Badge>
                    <Text fontSize="sm" color="gray.500">
                      {new Date().toLocaleDateString()}
                    </Text>
                  </HStack>
                  <Heading size="md" lineHeight="1.3">
                    {post.title}
                  </Heading>
                </VStack>
              </CardHeader>
              <CardBody>
                <VStack gap={4} height="full" align="stretch">
                  <Text color="gray.600" lineClamp={4} flex="1">
                    {post.body}
                  </Text>
                  
                  <Separator />
                  
                  <HStack gap={2} justify="space-between">
                    <HStack gap={2}>
                      <Button
                        size="sm"
                        colorPalette="blue"
                        variant="outline"
                        onClick={() => handleEdit(post)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        colorPalette="red"
                        variant="outline"
                        onClick={() => handleDelete(post._id)}
                        loading={deleteMutation.isPending}
                      >
                        Delete
                      </Button>
                    </HStack>
                    <Button
                      size="sm"
                      colorPalette="blue"
                      variant="ghost"
                      as={RouterLink}
                      to={`/posts/${post._id}`}
                    >
                      Read More →
                    </Button>
                  </HStack>
                </VStack>
              </CardBody>
            </CardRoot>
          ))}
        </SimpleGrid>

        {/* Empty State */}
        {posts?.length === 0 && (
          <CardRoot>
            <CardBody textAlign="center" py={12}>
              <VStack gap={4}>
                <Heading size="lg" color="gray.500">No Posts Yet</Heading>
                <Text color="gray.600">
                  Be the first to share your knowledge with the community!
                </Text>
                <Button as={RouterLink} to="/posts/create" colorPalette="blue" size="lg">
                  Write Your First Post
                </Button>
              </VStack>
            </CardBody>
          </CardRoot>
        )}
      </VStack>

      {/* Edit Dialog */}
      <EditPostDialog
        open={isOpen}
        onOpenChange={(e) => !e.open && setIsOpen(false)}
        post={editingPost}
        onUpdate={handleUpdate}
        loading={updateMutation.isPending}
      />
    </Container>
  );
};

// Edit Post Dialog Component
const EditPostDialog = ({ open, onOpenChange, post, onUpdate, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    userId: '',
  });

  React.useEffect(() => {
    if (post) {
      setFormData({
        title: post.title || '',
        body: post.body || '',
        userId: post.userId || '',
      });
    }
  }, [post]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <form onSubmit={handleSubmit}>
            <Dialog.Header>
              <Dialog.Title>Edit Post</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <VStack gap={4}>
                <Field.Root>
                  <Field.Label>Title</Field.Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>Body</Field.Label>
                  <Textarea
                    value={formData.body}
                    onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                    rows={4}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>User ID</Field.Label>
                  <Input
                    type="number"
                    value={formData.userId}
                    onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                  />
                </Field.Root>
              </VStack>
            </Dialog.Body>
            <Dialog.Footer>
              <Button variant="ghost" mr={3} onClick={() => onOpenChange({ open: false })}>
                Cancel
              </Button>
              <Button colorPalette="blue" type="submit" loading={loading}>
                Update
              </Button>
            </Dialog.Footer>
          </form>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
};

export default PostsList;
