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
  Table,
  Progress,
  Stat,
  StatLabel,
  StatValueText,
  StatHelpText,
  StatUpIndicator,
  StatDownIndicator,
} from '@chakra-ui/react';

const Admin = () => {
  // Mock admin data
  const stats = [
    { label: 'Total Posts', value: '24', change: '+12%', arrow: 'up', colorPalette: 'blue' },
    { label: 'Active Users', value: '156', change: '+8%', arrow: 'up', colorPalette: 'green' },
    { label: 'Categories', value: '8', change: '+2', arrow: 'up', colorPalette: 'purple' },
    { label: 'Comments', value: '342', change: '+15%', arrow: 'up', colorPalette: 'orange' },
  ];

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active', role: 'Author' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Active', role: 'Admin' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', status: 'Inactive', role: 'Author' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', status: 'Active', role: 'Author' },
  ];

  const systemHealth = [
    { metric: 'Server Uptime', value: '99.9%', status: 'Excellent', colorPalette: 'green' },
    { metric: 'Database Performance', value: '95%', status: 'Good', colorPalette: 'blue' },
    { metric: 'Memory Usage', value: '78%', status: 'Normal', colorPalette: 'yellow' },
    { metric: 'Storage Space', value: '45%', status: 'Good', colorPalette: 'green' },
  ];

  return (
    <Container maxW="container.xl" py={8}>
      <VStack gap={8} align="stretch">
        {/* Header */}
        <Box>
          <Heading size="2xl" mb={3} colorPalette="blue">
            Admin Dashboard
          </Heading>
          <Text fontSize="lg" color="gray.600">
            Manage your blog platform, users, and system settings
          </Text>
        </Box>

        {/* Quick Stats */}
        <SimpleGrid columns={{ base: 2, md: 4 }} gap={6}>
          {stats.map((stat, index) => (
            <CardRoot key={index} shadow="md">
              <CardBody textAlign="center">
                <Stat.Root>
                  <StatLabel color="gray.600" fontSize="sm">{stat.label}</StatLabel>
                  <StatValueText fontSize="3xl" colorPalette={stat.colorPalette} mb={2}>
                    {stat.value}
                  </StatValueText>
                  <StatHelpText>
                    {stat.arrow === 'up' ? <StatUpIndicator /> : <StatDownIndicator />}
                    {stat.change}
                  </StatHelpText>
                </Stat.Root>
              </CardBody>
            </CardRoot>
          ))}
        </SimpleGrid>

        {/* Admin Actions */}
        <CardRoot>
          <CardBody>
            <VStack gap={6}>
              <Heading size="lg" textAlign="center">Administrative Actions</Heading>
              <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} w="full">
                <VStack gap={4} p={6} bg="blue.50" borderRadius="md" border="1px" borderColor="blue.200">
                  <Heading size="md" colorPalette="blue">Content Management</Heading>
                  <Text textAlign="center" color="gray.700">
                    Manage blog posts, categories, and content moderation.
                  </Text>
                  <HStack gap={3}>
                    <Button as={RouterLink} to="/posts" colorPalette="blue" size="sm">
                      View All Posts
                    </Button>
                    <Button as={RouterLink} to="/posts/create" variant="outline" size="sm">
                      Create Post
                    </Button>
                  </HStack>
                </VStack>
                
                <VStack gap={4} p={6} bg="green.50" borderRadius="md" border="1px" borderColor="green.200">
                  <Heading size="md" colorPalette="green">User Management</Heading>
                  <Text textAlign="center" color="gray.700">
                    Manage user accounts, permissions, and roles.
                  </Text>
                  <HStack gap={3}>
                    <Button as={RouterLink} to="/users" colorPalette="green" size="sm">
                      View Users
                    </Button>
                    <Button as={RouterLink} to="/users/create" variant="outline" size="sm">
                      Add User
                    </Button>
                  </HStack>
                </VStack>
              </SimpleGrid>
            </VStack>
          </CardBody>
        </CardRoot>

        {/* System Health */}
        <CardRoot>
          <CardBody>
            <VStack gap={6}>
              <Heading size="lg">System Health</Heading>
              <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} w="full">
                {systemHealth.map((item, index) => (
                  <Box key={index} p={4} border="1px" borderColor="gray.200" borderRadius="md">
                    <HStack justify="space-between" mb={3}>
                      <Text fontWeight="semibold">{item.metric}</Text>
                      <Badge colorPalette={item.colorPalette} size="sm">
                        {item.status}
                      </Badge>
                    </HStack>
                    <Text fontSize="2xl" fontWeight="bold" mb={2}>
                      {item.value}
                    </Text>
                    <Progress.Root value={parseInt(item.value)} colorPalette={item.colorPalette} />
                  </Box>
                ))}
              </SimpleGrid>
            </VStack>
          </CardBody>
        </CardRoot>

        {/* Recent Users */}
        <CardRoot>
          <CardBody>
            <VStack gap={6}>
              <HStack justify="space-between" w="full">
                <Heading size="lg">Recent Users</Heading>
                <Button as={RouterLink} to="/users" variant="ghost" colorPalette="blue">
                  View All Users →
                </Button>
              </HStack>
              
              <Box overflowX="auto" w="full">
                <Table.Root>
                  <Table.Header>
                    <Table.Row>
                      <Table.ColumnHeader>Name</Table.ColumnHeader>
                      <Table.ColumnHeader>Email</Table.ColumnHeader>
                      <Table.ColumnHeader>Status</Table.ColumnHeader>
                      <Table.ColumnHeader>Role</Table.ColumnHeader>
                      <Table.ColumnHeader>Actions</Table.ColumnHeader>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {recentUsers.map((user) => (
                      <Table.Row key={user.id}>
                        <Table.Cell fontWeight="semibold">{user.name}</Table.Cell>
                        <Table.Cell>{user.email}</Table.Cell>
                        <Table.Cell>
                          <Badge 
                            colorPalette={user.status === 'Active' ? 'green' : 'red'} 
                            size="sm"
                          >
                            {user.status}
                          </Badge>
                        </Table.Cell>
                        <Table.Cell>
                          <Badge colorPalette="blue" size="sm">
                            {user.role}
                          </Badge>
                        </Table.Cell>
                        <Table.Cell>
                          <HStack gap={2}>
                            <Button size="sm" variant="outline" colorPalette="blue">
                              Edit
                            </Button>
                            <Button size="sm" variant="outline" colorPalette="red">
                              Delete
                            </Button>
                          </HStack>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              </Box>
            </VStack>
          </CardBody>
        </CardRoot>

        {/* Quick Links */}
        <CardRoot>
          <CardBody>
            <VStack gap={6}>
              <Heading size="lg" textAlign="center">Quick Access</Heading>
              <SimpleGrid columns={{ base: 1, md: 3 }} gap={4} w="full">
                <Button as={RouterLink} to="/posts" colorPalette="blue" size="lg" variant="outline">
                  Manage Posts
                </Button>
                <Button as={RouterLink} to="/users" colorPalette="green" size="lg" variant="outline">
                  Manage Users
                </Button>
                <Button as={RouterLink} to="/" colorPalette="purple" size="lg" variant="outline">
                  View Blog
                </Button>
              </SimpleGrid>
            </VStack>
          </CardBody>
        </CardRoot>
      </VStack>
    </Container>
  );
};

export default Admin;
