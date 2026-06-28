import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth'; // ✅ signOut import kiya
import { auth } from '../Config/Firebase';

const Auth = createContext();
const initialState = { isAuth: false, user: null }; // {} ki jagah null zyada safe hai

const AuthContext = ({ children }) => {

  const [state, setState] = useState(initialState);

  const [isAppLoading, setIsAppLoading] = useState(true);

  useEffect(() => {
    // ✅ Firebase ka real-time listener jo automatic login/logout detect karta hai
    const authentication = onAuthStateChanged(auth, (user) => {
      if (user) {
        setState({ isAuth: true, user: user });
      } else {
        setState(initialState);
      }
      setIsAppLoading(false); // Check hone ke baad loader off
    });

    return () => authentication(); // Clean up listener
  }, []);

  // ✅ Ab is function ki koi zaroorat nahi padegi, par custom state update ke liye ise safe kar diya hai
  const handleLogin = (userData) => {
    setState({ isAuth: true, user: userData });
  };

  // ✅ Firebase se complete Sign Out handler
  const handleLogout = () => {
    setIsAppLoading(true);
    signOut(auth)
      .then(() => {
        setState(initialState);
      })
      .catch((error) => {
        console.error("Logout error:", error);
      })
      .finally(() => {
        setIsAppLoading(false);
      });
  };

  return (
    <Auth.Provider value={{ ...state, isAppLoading, handleLogin, handleLogout }}>
      {children}
    </Auth.Provider>
  );
};

export default AuthContext;
export const useAuth = () => useContext(Auth);