
import { createContext, useState } from "react";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState("");

  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 3000);
  };

  return (
    <AppContext.Provider
      value={{
        loading,
        setLoading,
        notification,
        showNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
