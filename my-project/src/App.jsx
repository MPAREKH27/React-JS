import UserContext from "./context/UserContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { NotificationProvider } from "./context/NotificationContext";

import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import ThemeSection from "./components/ThemeSection";
import NotificationDemo from "./components/NotificationDemo";

// Root: all providers wrap the app
 function App() {
  return (
    <UserContext.Provider value={{ username: "Mohit Parekh", loggedIn: true }}>
      <ThemeProvider>
        <NotificationProvider>
       
          <ThemedApp />
        </NotificationProvider>
      </ThemeProvider>
      
    </UserContext.Provider>
  )
}
export default App