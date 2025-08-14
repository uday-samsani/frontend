import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  Box,
  HStack,
  Button,
  Heading,
  VStack,
  useDisclosure,
  IconButton,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerBackdrop,
  DrawerContent,
  DrawerCloseTrigger,
} from '@chakra-ui/react';

const Navigation = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Blog Posts', path: '/posts' },
    { label: 'Write Post', path: '/posts/create' },
    { label: 'Admin', path: '/admin' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const DesktopNav = () => (
    <HStack gap={4} display={{ base: 'none', md: 'flex' }}>
      {navItems.map((item) => (
        <Button
          key={item.path}
          as={RouterLink}
          to={item.path}
          variant={isActive(item.path) ? 'solid' : 'ghost'}
          colorPalette={isActive(item.path) ? 'blue' : 'gray'}
          size="sm"
        >
          {item.label}
        </Button>
      ))}
    </HStack>
  );

  const MobileNav = () => (
    <VStack gap={4} align="stretch">
      {navItems.map((item) => (
        <Button
          key={item.path}
          as={RouterLink}
          to={item.path}
          variant={isActive(item.path) ? 'solid' : 'ghost'}
          colorPalette={isActive(item.path) ? 'blue' : 'gray'}
          size="lg"
          justifyContent="flex-start"
          onClick={onClose}
        >
          {item.label}
        </Button>
      ))}
    </VStack>
  );

  return (
    <Box as="nav" bg="white" borderBottom="1px" borderColor="gray.200" px={4} py={3}>
      <HStack justify="space-between" maxW="container.xl" mx="auto">
        {/* Logo/Brand */}
        <RouterLink to="/">
          <Heading size="lg" colorPalette="blue" cursor="pointer">
            DevBlog
          </Heading>
        </RouterLink>

        {/* Desktop Navigation */}
        <DesktopNav />

        {/* Mobile Menu Button */}
        <IconButton
          display={{ base: 'flex', md: 'none' }}
          onClick={onOpen}
          aria-label="Open menu"
          icon={<Box as="span" fontSize="20px">☰</Box>}
          variant="ghost"
          size="sm"
        />
      </HStack>

      {/* Mobile Navigation Drawer */}
      <Drawer.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>Menu</Drawer.Title>
              <Drawer.CloseTrigger />
            </Drawer.Header>
            <Drawer.Body>
              <MobileNav />
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </Box>
  );
};

export default Navigation;
