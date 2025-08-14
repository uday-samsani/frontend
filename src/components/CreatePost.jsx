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
  Textarea,
  CardRoot,
  CardBody,
  Container,
  Text,
  HStack,
  Badge,
  Separator,
} from '@chakra-ui/react';
import { createPost } from '../api/posts';
import { toast } from '../utils/toast';

const CreatePost = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Post created successfully!');
      reset();
      navigate('/posts');
    },
    onError: (error) => {
      toast.error(`Failed to create post: ${error.message}`);
    },
  });

  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  return (
    <Container maxW="container.md" py={8}>
      <VStack gap={6} align="stretch">
        {/* Header */}
        <Box textAlign="center">
          <Heading size="xl" mb={3}>Write a New Blog Post</Heading>
          <Text color="gray.600" fontSize="lg">
            Share your knowledge and insights with the developer community
          </Text>
        </Box>

        {/* Form */}
        <CardRoot shadow="lg">
          <CardBody p={8}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <VStack gap={6} align="stretch">
                {/* Title Field */}
                <Field.Root invalid={!!errors.title}>
                  <Field.Label fontSize="lg" fontWeight="semibold">Post Title</Field.Label>
                  <Input
                    {...register('title', { 
                      required: 'Title is required',
                      minLength: { value: 5, message: 'Title must be at least 5 characters' }
                    })}
                    placeholder="Enter an engaging title for your post"
                    size="lg"
                    fontSize="md"
                  />
                  <Field.ErrorText>
                    {errors.title && errors.title.message}
                  </Field.ErrorText>
                </Field.Root>

                {/* Body Field */}
                <Field.Root invalid={!!errors.body}>
                  <Field.Label fontSize="lg" fontWeight="semibold">Post Content</Field.Label>
                  <Textarea
                    {...register('body', { 
                      required: 'Content is required',
                      minLength: { value: 50, message: 'Content must be at least 50 characters' }
                    })}
                    placeholder="Write your post content here. Share your knowledge, experiences, and insights..."
                    rows={12}
                    fontSize="md"
                    resize="vertical"
                  />
                  <Field.ErrorText>
                    {errors.body && errors.body.message}
                  </Field.ErrorText>
                </Field.Root>

                {/* User ID Field */}
                <Field.Root invalid={!!errors.userId}>
                  <Field.Label fontSize="lg" fontWeight="semibold">Author ID</Field.Label>
                  <Input
                    type="number"
                    {...register('userId', { 
                      required: 'Author ID is required',
                      min: { value: 1, message: 'Author ID must be positive' }
                    })}
                    placeholder="Enter your user ID"
                    size="lg"
                  />
                  <Field.ErrorText>
                    {errors.userId && errors.userId.message}
                  </Field.ErrorText>
                </Field.Root>

                <Separator />

                {/* Writing Tips */}
                <Box p={4} bg="blue.50" borderRadius="md" border="1px" borderColor="blue.200">
                  <VStack gap={3} align="stretch">
                    <Heading size="sm" colorPalette="blue">💡 Writing Tips</Heading>
                    <VStack gap={2} align="stretch" fontSize="sm" color="gray.700">
                      <Text>• Write clear, concise content that provides value to readers</Text>
                      <Text>• Use proper formatting and structure to improve readability</Text>
                      <Text>• Include code examples when relevant</Text>
                      <Text>• Proofread your content before publishing</Text>
                    </VStack>
                  </VStack>
                </Box>

                {/* Submit Button */}
                <HStack gap={4} justify="center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => navigate('/posts')}
                    px={8}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    colorPalette="blue"
                    size="lg"
                    loading={isSubmitting || createMutation.isPending}
                    px={8}
                  >
                    {createMutation.isPending ? 'Publishing...' : 'Publish Post'}
                  </Button>
                </HStack>
              </VStack>
            </form>
          </CardBody>
        </CardRoot>
      </VStack>
    </Container>
  );
};

export default CreatePost;
