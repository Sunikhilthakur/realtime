import { ChakraProvider, Box, Button, VStack, Heading } from "@chakra-ui/react";
import { NotificationProvider, NotificationContext } from "./NotificationContext";
import NotificationList from "./NotificationList";
import { useContext } from "react";

function Dashboard() {
  const { markAllAsRead, stopNotifications } = useContext(NotificationContext);

  return (
    <Box maxW="md" mx="auto" mt="8" p="4" borderWidth="1px" borderRadius="lg">
      <Heading size="lg" mb="4" textAlign="center">
        📢 Notification Panel
      </Heading>
      <NotificationList />
      <VStack spacing="4" mt="6">
        <Button colorScheme="blue" onClick={markAllAsRead} w="full">
          Mark All as Read
        </Button>
        <Button colorScheme="red" onClick={stopNotifications} w="full">
          Stop Notifications
        </Button>
      </VStack>
    </Box>
  );
}

export default function App() {
  return (
    <ChakraProvider>
      <NotificationProvider>
        <Dashboard />
      </NotificationProvider>
    </ChakraProvider>
  );
}
