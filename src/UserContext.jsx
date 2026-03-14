import { UserContext } from "./AuthContext.jsx";

export default function Userauthorized({ user, children }) {
  /* 'user' here IS exactly the object you sent: { email, onLogoutCallback }
  You are now taking that object and plugging it into the 'value' attribute of the Context Provider.
  <Userauthorized user={{ email: currentUser, onLogoutCallback: handleLogoutCallback }}>
     */
  return <UserContext value={user}>{children}</UserContext>;
}
