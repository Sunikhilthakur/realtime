import React, { createContext, useState, useEffect, useRef } from "react";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [intervalId, setIntervalId] = useState(null);
  const counterRef = useRef(1); // ensures unique IDs

  // Add new notification
  const addNotification = (message) => {
    const newNotification = {
      id: counterRef.current++,
      message,
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Start notification interval
  useEffect(() => {
    const id = setInterval(() => {
      addNotification("🔔 You have a new message!");
      // Optional: play sound
      const audio = new Audio(
        "https://www.myinstants.com/media/sounds/notification.mp3"
      );
      audio.play().catch(() => {}); // ignore autoplay block
    }, 5000);
    setIntervalId(id);

    return () => clearInterval(id);
  }, []);

  // Stop notifications
  const stopNotifications = () => {
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAllAsRead,
        stopNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
