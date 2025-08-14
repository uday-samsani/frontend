import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  CardRoot,
  CardBody,
  Button,
  Container,
  SimpleGrid,
  Badge,
  Separator,
  Input,
  InputGroup,
  InputAddon,
} from '@chakra-ui/react';

const Home = () => {
  // Mock featured blog posts for the home page
  const featuredPosts = [
    {
      id: 1,
      title: 'Getting Started with React Development',
      excerpt: 'Learn the fundamentals of React and start building modern web applications with this comprehensive guide.',
      author: 'John Doe',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'React',
      colorPalette: 'blue',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
    },
    {
      id: 2,
      title: 'Mastering Chakra UI Components',
      excerpt: 'Discover how to create beautiful and accessible user interfaces using Chakra UI v3 components.',
      author: 'Jane Smith',
      date: '2024-01-12',
      readTime: '8 min read',
      category: 'UI/UX',
      colorPalette: 'green',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop',
    },
    {
      id: 3,
      title: 'Building Full-Stack Applications',
      excerpt: 'A complete walkthrough of building modern full-stack applications with React, Node.js, and MongoDB.',
      author: 'Mike Johnson',
      date: '2024-01-10',
      readTime: '12 min read',
      category: 'Full-Stack',
      colorPalette: 'purple',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop',
    },
  ];

  const categories = [
    { name: 'React', count: 8, colorPalette: 'blue' },
    { name: 'JavaScript', count: 12, colorPalette: 'yellow' },
    { name: 'Node.js', count: 6, colorPalette: 'green' },
    { name: 'UI/UX', count: 4, colorPalette: 'purple' },
    { name: 'DevOps', count: 3, colorPalette: 'orange' },
    { name: 'Database', count: 5, colorPalette: 'red' },
  ];

  const newsletterSubscribers = 1247;

  return (
    <Container maxW="container.xl" py={8}>
      <VStack gap={12} align="stretch">
        {/* Hero Section */}
        <Box textAlign="center" py={16}>
          <Heading size="3xl" mb={6} colorPalette="blue" lineHeight="1.2">
            Welcome to DevBlog
          </Heading>
          <Text fontSize="xl" color="gray.600" maxW="3xl" mx="auto" mb={8}>
            A modern platform for developers to share knowledge, insights, and experiences. 
            Discover amazing content and contribute to the community.
          </Text>
          
          {/* Search Bar */}
          <Box maxW="2xl" mx="auto" mb={8}>
            <HStack gap={4}>
              <Input 
                placeholder="Search for articles, tutorials, and insights..." 
                bg="white"
                border="2px"
                borderColor="gray.200"
                _focus={{ borderColor: 'blue.400', boxShadow: 'outline' }}
                size="lg"
              />
              <Button size="lg" colorPalette="blue" px={8}>
                Search
              </Button>
            </HStack>
          </Box>

          <HStack gap={4} justify="center">
            <Button
              as={RouterLink}
              to="/posts"
              size="lg"
              colorPalette="blue"
              px={8}
            >
              Explore Posts
            </Button>
            <Button
              as={RouterLink}
              to="/posts/create"
              size="lg"
              colorPalette="green"
              variant="outline"
              px={8}
            >
              Write a Post
            </Button>
          </HStack>
        </Box>

        {/* Featured Posts Section */}
        <Box>
          <HStack justify="space-between" mb={8}>
            <Heading size="xl">Featured Posts</Heading>
            <Button as={RouterLink} to="/posts" variant="ghost" colorPalette="blue">
              View All Posts →
            </Button>
          </HStack>
          
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
            {featuredPosts.map((post) => (
              <CardRoot key={post.id} shadow="lg" height="full" _hover={{ shadow: 'xl', transform: 'translateY(-4px)' }} transition="all 0.3s">
                <CardBody p={0}>
                  <Box 
                    bgImage={`url(${post.image})`}
                    bgSize="cover"
                    bgPosition="center"
                    height="200px"
                    borderTopRadius="md"
                  />
                  <Box p={6}>
                    <VStack gap={4} align="stretch">
                      <HStack justify="space-between">
                        <Badge colorPalette={post.colorPalette} size="sm">
                          {post.category}
                        </Badge>
                        <Text fontSize="sm" color="gray.500">
                          {post.readTime}
                        </Text>
                      </HStack>
                      <Heading size="md" lineHeight="1.3">
                        {post.title}
                      </Heading>
                      <Text color="gray.600" lineClamp={3}>
                        {post.excerpt}
                      </Text>
                      
                      <Separator />
                      
                      <HStack justify="space-between" fontSize="sm" color="gray.500">
                        <Text>By {post.author}</Text>
                        <Text>{new Date(post.date).toLocaleDateString()}</Text>
                      </HStack>
                      <Button
                        as={RouterLink}
                        to={`/posts/${post.id}`}
                        colorPalette={post.colorPalette}
                        variant="outline"
                        w="full"
                      >
                        Read More
                      </Button>
                    </VStack>
                  </Box>
                </CardBody>
              </CardRoot>
            ))}
          </SimpleGrid>
        </Box>

        {/* Categories Section */}
        <CardRoot>
          <CardBody>
            <VStack gap={6}>
              <Heading size="lg" textAlign="center">Explore by Category</Heading>
              <SimpleGrid columns={{ base: 2, md: 3, lg: 6 }} gap={4} w="full">
                {categories.map((category) => (
                  <Button
                    key={category.name}
                    as={RouterLink}
                    to={`/posts?category=${category.name}`}
                    colorPalette={category.colorPalette}
                    variant="outline"
                    size="lg"
                    height="auto"
                    py={6}
                    flexDirection="column"
                    gap={2}
                  >
                    <Text fontWeight="bold">{category.name}</Text>
                    <Text fontSize="sm" opacity={0.8}>{category.count} posts</Text>
                  </Button>
                ))}
              </SimpleGrid>
            </VStack>
          </CardBody>
        </CardRoot>

        {/* Newsletter Section */}
        <CardRoot bg="blue.50" border="1px" borderColor="blue.200">
          <CardBody textAlign="center" py={12}>
            <VStack gap={6}>
              <Heading size="xl" colorPalette="blue">Stay Updated</Heading>
              <Text fontSize="lg" color="gray.700" maxW="2xl">
                Join {newsletterSubscribers.toLocaleString()}+ developers who get our latest articles and insights delivered to their inbox.
              </Text>
              <HStack gap={4} justify="center">
                <Input 
                  placeholder="Enter your email address" 
                  size="lg" 
                  maxW="400px"
                  bg="white"
                />
                <Button size="lg" colorPalette="blue" px={8}>
                  Subscribe
                </Button>
              </HStack>
              <Text fontSize="sm" color="gray.600">
                No spam, unsubscribe at any time.
              </Text>
            </VStack>
          </CardBody>
        </CardRoot>

        {/* Call to Action */}
        <Box textAlign="center" py={12}>
          <Heading size="xl" mb={4}>Ready to Share Your Knowledge?</Heading>
          <Text fontSize="lg" color="gray.600" mb={8}>
            Join our community of developers and start sharing your insights, tutorials, and experiences today.
          </Text>
          <HStack gap={4} justify="center">
            <Button
              as={RouterLink}
              to="/posts/create"
              size="lg"
              colorPalette="blue"
              px={8}
            >
              Write Your First Post
            </Button>
            <Button
              as={RouterLink}
              to="/posts"
              size="lg"
              colorPalette="green"
              variant="outline"
              px={8}
            >
              Explore Content
            </Button>
          </HStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default Home;
