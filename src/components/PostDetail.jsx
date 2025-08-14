import React from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  CardRoot,
  CardHeader,
  CardBody,
  Badge,
  Container,
  Skeleton,
  SkeletonText,
  Alert,
  Separator,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from '@chakra-ui/react';
import { fetchPostById } from '../api/posts';
import { toast } from '../utils/toast';
import { isDevelopment } from '../config/api';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: post,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['post', id],
    queryFn: () => fetchPostById(id),
    retry: 1,
  });

  if (isLoading) {
    return (
      <Container maxW="container.lg" py={8}>
        <VStack gap={6} align="stretch">
          {/* Breadcrumb Skeleton */}
          <Skeleton height="20px" width="200px" />
          
          {/* Title Skeleton */}
          <Skeleton height="40px" width="80%" />
          
          {/* Meta Skeleton */}
          <HStack gap={4}>
            <Skeleton height="24px" width="100px" />
            <Skeleton height="24px" width="120px" />
          </HStack>
          
          {/* Content Skeleton */}
          <CardRoot>
            <CardBody>
              <SkeletonText mt="4" noOfLines={8} spacing="4" />
            </CardBody>
          </CardRoot>
        </VStack>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxW="container.lg" py={8}>
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Title>Error!</Alert.Title>
          <Alert.Description>
            Failed to load post: {error.message}
          </Alert.Description>
        </Alert.Root>
        <Button
          mt={4}
          colorPalette="blue"
          onClick={() => navigate('/posts')}
        >
          ← Back to Posts
        </Button>
      </Container>
    );
  }

  if (!post) {
    return (
      <Container maxW="container.lg" py={8}>
        <Alert.Root status="warning">
          <Alert.Indicator />
          <Alert.Title>Post Not Found</Alert.Title>
          <Alert.Description>
            The post you're looking for doesn't exist.
          </Alert.Description>
        </Alert.Root>
        <Button
          mt={4}
          colorPalette="blue"
          onClick={() => navigate('/posts')}
        >
          ← Back to Posts
        </Button>
      </Container>
    );
  }

  return (
    <Container maxW="container.lg" py={8}>
      <VStack gap={6} align="stretch">
        {/* Breadcrumb Navigation */}
        <Breadcrumb>
          <BreadcrumbItem>
            <BreadcrumbLink as={RouterLink} to="/">
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink as={RouterLink} to="/posts">
              Posts
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem isCurrentPage>
            <BreadcrumbLink>{post.title}</BreadcrumbLink>
          </BreadcrumbItem>
        </Breadcrumb>

        {/* Post Header */}
        <Box>
          <Heading size="2xl" mb={4} lineHeight="1.2">
            {post.title}
          </Heading>
          
          <HStack gap={4} mb={6} flexWrap="wrap">
            <Badge colorPalette="blue" size="lg">
              User ID: {post.userId}
            </Badge>
            <Text fontSize="lg" color="gray.600">
              {new Date(post.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
            {post.updatedAt !== post.createdAt && (
              <Text fontSize="sm" color="gray.500">
                (Updated: {new Date(post.updatedAt).toLocaleDateString()})
              </Text>
            )}
          </HStack>
        </Box>

        {/* Post Content */}
        <CardRoot shadow="lg">
          <CardBody py={8}>
            <Text fontSize="lg" lineHeight="1.8" color="gray.700" whiteSpace="pre-wrap">
              {post.body}
            </Text>
          </CardBody>
        </CardRoot>

        {/* Action Buttons */}
        <HStack gap={4} justify="center">
          <Button
            as={RouterLink}
            to="/posts"
            colorPalette="blue"
            variant="outline"
            size="lg"
          >
            ← Back to Posts
          </Button>
          <Button
            as={RouterLink}
            to={`/posts/${id}/edit`}
            colorPalette="blue"
            size="lg"
          >
            Edit Post
          </Button>
        </HStack>

        {/* Development Info */}
        {isDevelopment() && (
          <Box mt={8} p={4} bg="gray.100" borderRadius="md">
            <Text fontSize="sm" color="gray.600">
              <strong>Development Info:</strong> Post ID: {post._id} | 
              Created: {new Date(post.createdAt).toISOString()} | 
              Updated: {new Date(post.updatedAt).toISOString()}
            </Text>
          </Box>
        )}
      </VStack>
    </Container>
  );
};

export default PostDetail;
