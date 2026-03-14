import { createContext } from "react";

export const UserContext = createContext(
  sessionStorage.getItem("userEmail") || null
);
/*This code creates a Context object that allows to share user data (like a username or auth token) throughout the entire component tree without "prop drilling" (passing data through every middleman component).

*/
