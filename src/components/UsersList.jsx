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
  Badge,
  Container,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { fetchUsers, updateUser, deleteUser } from '../api/users';
import { toast } from '../utils/toast';

const UsersList = () => {
  const [editingUser, setEditingUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const queryClient = useQueryClient();

  // Fetch users query
  const {
    data: users,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  // Update user mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User updated successfully');
      setIsOpen(false);
      setEditingUser(null);
    },
    onError: (error) => {
      toast.error(`Failed to update user: ${error.message}`);
    },
  });

  // Delete user mutation
  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User deleted successfully');
    },
    onError: (error) => {
      toast.error(`Failed to delete user: ${error.message}`);
    },
  });

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleUpdate = (formData) => {
    updateMutation.mutate({
      id: editingUser._id,
      data: formData,
    });
  };

  if (isLoading) {
    return (
      <Container maxW="container.xl" py={8}>
        <Heading mb={6}>Users</Heading>
        <VStack gap={4} align="stretch">
          {[...Array(5)].map((_, i) => (
            <CardRoot key={i}>
              <CardHeader>
                <Skeleton height="20px" width="60%" />
              </CardHeader>
              <CardBody>
                <SkeletonText mt="4" lineClamp={3} spacing="4" />
              </CardBody>
            </CardRoot>
          ))}
        </VStack>
      </Container>
    );
  }

  if (error) {
    return (
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Title>Error!</Alert.Title>
        <Alert.Description>
          Failed to load users: {error.message}
        </Alert.Description>
      </Alert.Root>
    );
  }

  return (
    <Container maxW="container.xl" py={8}>
      <HStack justify="space-between" mb={6}>
        <Heading>Users</Heading>
        <Button as={RouterLink} to="/users/create" colorPalette="green">
          Create New User
        </Button>
      </HStack>

      <VStack gap={4} align="stretch">
        {users?.map((user) => (
          <CardRoot key={user._id} shadow="md">
            <CardHeader>
              <HStack justify="space-between">
                <Heading size="md">{user.name}</Heading>
                <Badge colorPalette="green">ID: {user._id}</Badge>
              </HStack>
            </CardHeader>
            <CardBody>
              <VStack gap={2} align="stretch">
                <Text><strong>Email:</strong> {user.email}</Text>
                <Text><strong>Username:</strong> {user.username}</Text>
                <HStack gap={2} justify="space-between">
                  <HStack gap={2}>
                    <Button
                      size="sm"
                      colorPalette="blue"
                      variant="outline"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      colorPalette="red"
                      variant="outline"
                      onClick={() => handleDelete(user._id)}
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
                    to={`/users/${user._id}`}
                  >
                    View Details →
                  </Button>
                </HStack>
              </VStack>
            </CardBody>
          </CardRoot>
        ))}
      </VStack>

      {/* Edit Dialog */}
      <EditUserDialog
        open={isOpen}
        onOpenChange={(e) => !e.open && setIsOpen(false)}
        user={editingUser}
        onUpdate={handleUpdate}
        loading={updateMutation.isPending}
      />
          </Container>
  );
};

// Edit User Dialog Component
const EditUserDialog = ({ open, onOpenChange, user, onUpdate, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
  });

  React.useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        username: user.username || '',
      });
    }
  }, [user]);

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
              <Dialog.Title>Edit User</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <VStack gap={4}>
                <Field.Root>
                  <Field.Label>Name</Field.Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>Email</Field.Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>Username</Field.Label>
                  <Input
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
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

export default UsersList;
