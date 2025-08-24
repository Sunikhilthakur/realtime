import { useContext } from "react";
import { NotificationContext } from "./NotificationContext";
import { Box, VStack, Text } from "@chakra-ui/react";

const NotificationList = () => {
  const { notifications } = useContext(NotificationContext);

  return (
    <VStack align="stretch" spacing="3" p="4">
      {notifications.length === 0 ? (
        <Text>No notifications yet...</Text>
      ) : (
        notifications.map((n) => (
          <Box
            key={n.id}
            p="3"
            borderRadius="md"
            bg={n.read ? "gray.100" : "yellow.100"}
            fontWeight={n.read ? "normal" : "bold"}
            shadow="sm"
          >
            {n.message}
          </Box>
        ))
      )}
    </VStack>
  );
};

export default NotificationList;
