import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Heading,
  Button,
  VStack,
  Field,
  Input,
  CardRoot,
  CardBody,
} from '@chakra-ui/react';
import { createUser } from '../api/users';
import { toast } from '../utils/toast';

const CreateUser = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User created successfully!');
      reset();
      navigate('/users');
    },
    onError: (error) => {
      toast.error(`Failed to create user: ${error.message}`);
    },
  });

  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  return (
    <Box>
      <Heading mb={6}>Create New User</Heading>
      <CardRoot>
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)}>
            <VStack gap={4} align="stretch">
              <Field.Root invalid={!!errors.name}>
                <Field.Label>Name</Field.Label>
                <Input
                  {...register('name', { required: 'Name is required' })}
                  placeholder="Enter full name"
                />
                <Field.ErrorText>
                  {errors.name && errors.name.message}
                </Field.ErrorText>
              </Field.Root>

              <Field.Root invalid={!!errors.email}>
                <Field.Label>Email</Field.Label>
                <Input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  placeholder="Enter email address"
                />
                <Field.ErrorText>
                  {errors.email && errors.email.message}
                </Field.ErrorText>
              </Field.Root>

              <Field.Root invalid={!!errors.username}>
                <Field.Label>Username</Field.Label>
                <Input
                  {...register('username', { 
                    required: 'Username is required',
                    minLength: { value: 3, message: 'Username must be at least 3 characters' }
                  })}
                  placeholder="Enter username"
                />
                <Field.ErrorText>
                  {errors.username && errors.username.message}
                </Field.ErrorText>
              </Field.Root>

              <Button
                type="submit"
                colorPalette="blue"
                size="lg"
                loading={isSubmitting || createMutation.isPending}
                mt={4}
              >
                Create User
              </Button>
            </VStack>
          </form>
        </CardBody>
      </CardRoot>
    </Box>
  );
};

export default CreateUser;
