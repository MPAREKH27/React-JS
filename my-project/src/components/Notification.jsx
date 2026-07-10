import { createContext, useContext, useState } from "react";

// TASK 5 — NotificationContext (WhatsApp-style unread count)
const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [count, setCount] = useState(7);

  const increment = () => setCount((c) => c + 1);
  const clear = () => setCount(0);

  return (
    <NotificationContext.Provider value={{ count, increment, clear }}>
      {children}
    </NotificationContext.Provider>
  );
}

// Custom hook for easy access
export function useNotifications() {
  return useContext(NotificationContext);
}

export default NotificationContext;
