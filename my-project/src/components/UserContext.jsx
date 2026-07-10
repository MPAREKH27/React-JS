import { createContext } from "react";

// TASK 1 — Create UserContext with default values
const UserContext = createContext({
  username: "Mohit Parekh",
  loggedIn: true,
});

export default UserContext;
