import { useState, useEffect } from "react";
import UserContext from "./UserContext";

const STORAGE_KEY = "user";

// Read the saved user (if any) when the app first loads.
function loadUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    // saved value was broken or storage is unavailable: start logged out
    return null;
  }
}

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(loadUser);

  // Keep localStorage in sync whenever the user logs in or out.
  useEffect(() => {
    if (user) {
      // only store the username, never the password
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ username: user.username }),
      );
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;
