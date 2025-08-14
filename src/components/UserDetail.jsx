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
  Link,
} from '@chakra-ui/react';
import { fetchUserById } from '../api/users';
import { toast } from '../utils/toast';
import { isDevelopment } from '../config/api';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['user', id],
    queryFn: () => fetchUserById(id),
    retry: 1,
  });

  if (isLoading) {
    return (
      <Container maxW="container.lg" py={8}>
        <VStack gap={6} align="stretch">
          {/* Breadcrumb Skeleton */}
          <Skeleton height="20px" width="200px" />
          
          {/* Name Skeleton */}
          <Skeleton height="40px" width="60%" />
          
          {/* Meta Skeleton */}
          <HStack gap={4}>
            <Skeleton height="24px" width="100px" />
            <Skeleton height="24px" width="120px" />
          </HStack>
          
          {/* Content Skeleton */}
          <CardRoot>
            <CardBody>
              <SkeletonText mt="4" noOfLines={6} spacing="4" />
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
            Failed to load user: {error.message}
          </Alert.Description>
        </Alert.Root>
        <Button
          mt={4}
          colorPalette="blue"
          onClick={() => navigate('/users')}
        >
          ← Back to Users
        </Button>
      </Container>
    );
  }

  if (!user) {
    return (
      <Container maxW="container.lg" py={8}>
        <Alert.Root status="warning">
          <Alert.Indicator />
          <Alert.Title>User Not Found</Alert.Title>
          <Alert.Description>
            The user you're looking for doesn't exist.
          </Alert.Description>
        </Alert.Root>
        <Button
          mt={4}
          colorPalette="blue"
          onClick={() => navigate('/users')}
        >
          ← Back to Users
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
            <BreadcrumbLink as={RouterLink} to="/users">
              Users
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem isCurrentPage>
            <BreadcrumbLink>{user.name}</BreadcrumbLink>
          </BreadcrumbItem>
        </Breadcrumb>

        {/* User Header */}
        <Box>
          <Heading size="2xl" mb={4} lineHeight="1.2">
            {user.name}
          </Heading>
          
          <HStack gap={4} mb={6} flexWrap="wrap">
            <Badge colorPalette="blue" size="lg">
              @{user.username}
            </Badge>
            <Text fontSize="lg" color="gray.600">
              Member since {new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </HStack>
        </Box>

        {/* User Information */}
        <CardRoot shadow="lg">
          <CardBody py={8}>
            <VStack gap={6} align="stretch">
              {/* Contact Information */}
              <Box>
                <Heading size="md" mb={4} color="gray.700">
                  Contact Information
                </Heading>
                <VStack gap={3} align="stretch">
                  <HStack justify="space-between">
                    <Text fontWeight="semibold" color="gray.600">Email:</Text>
                    <Link href={`mailto:${user.email}`} color="blue.500">
                      {user.email}
                    </Link>
                  </HStack>
                  {user.phone && (
                    <HStack justify="space-between">
                      <Text fontWeight="semibold" color="gray.600">Phone:</Text>
                      <Link href={`tel:${user.phone}`} color="blue.500">
                        {user.phone}
                      </Link>
                    </HStack>
                  )}
                  {user.website && (
                    <HStack justify="space-between">
                      <Text fontWeight="semibold" color="gray.600">Website:</Text>
                      <Link href={user.website} color="blue.500" isExternal>
                        {user.website}
                      </Link>
                    </HStack>
                  )}
                </VStack>
              </Box>

              <Separator />

              {/* Account Information */}
              <Box>
                <Heading size="md" mb={4} color="gray.700">
                  Account Information
                </Heading>
                <VStack gap={3} align="stretch">
                  <HStack justify="space-between">
                    <Text fontWeight="semibold" color="gray.600">Username:</Text>
                    <Text>@{user.username}</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text fontWeight="semibold" color="gray.600">User ID:</Text>
                    <Text fontFamily="mono">{user._id}</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text fontWeight="semibold" color="gray.600">Created:</Text>
                    <Text>{new Date(user.createdAt).toLocaleDateString()}</Text>
                  </HStack>
                  {user.updatedAt !== user.createdAt && (
                    <HStack justify="space-between">
                      <Text fontWeight="semibold" color="gray.600">Last Updated:</Text>
                      <Text>{new Date(user.updatedAt).toLocaleDateString()}</Text>
                    </HStack>
                  )}
                </VStack>
              </Box>
            </VStack>
          </CardBody>
        </CardRoot>

        {/* Action Buttons */}
        <HStack gap={4} justify="center">
          <Button
            as={RouterLink}
            to="/users"
            colorPalette="blue"
            variant="outline"
            size="lg"
          >
            ← Back to Users
          </Button>
          <Button
            as={RouterLink}
            to={`/users/${id}/edit`}
            colorPalette="blue"
            size="lg"
          >
            Edit User
          </Button>
        </HStack>

        {/* Development Info */}
        {isDevelopment() && (
          <Box mt={8} p={4} bg="gray.100" borderRadius="md">
            <Text fontSize="sm" color="gray.600">
              <strong>Development Info:</strong> User ID: {user._id} | 
              Created: {new Date(user.createdAt).toISOString()} | 
              Updated: {new Date(user.updatedAt).toISOString()}
            </Text>
          </Box>
        )}
      </VStack>
    </Container>
  );
};

export default UserDetail;
