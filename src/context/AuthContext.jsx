import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const getRegisteredUsers = () => {
    const usersStr = localStorage.getItem("registeredUsers");
    return usersStr ? JSON.parse(usersStr) : {};
  };

  const signup = ({ username, password }) => {
    const users = getRegisteredUsers();

    if (users[username]) {
      return { success: false, message: "Username already exists" };
    }

    users[username] = password;
    localStorage.setItem("registeredUsers", JSON.stringify(users));

    return { success: true };
  };

  const login = ({ username, password }) => {
    const users = getRegisteredUsers();

    if (users[username] && users[username] === password) {
      localStorage.setItem("loggedInUser", JSON.stringify({ username }));
      setUser({ username });
      return { success: true };
    }
    return { success: false, message: "Invalid username or password" };
  };

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
