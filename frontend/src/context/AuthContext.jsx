import { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../api/authApi";

// 1. Global Auth Context create kar rahe hain
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // 2. Safe JSON parse (agar "undefined" ya corrupt data ho to crash na ho)
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("hostel_erp_user");
      if (!savedUser || savedUser === "undefined" || savedUser === "null") {
        return null;
      }
      return JSON.parse(savedUser);
    } catch {
      localStorage.removeItem("hostel_erp_user");
      return null;
    }
  });

  // 3. Initial JWT token localStorage se load karo
  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem("hostel_erp_token");
    return savedToken && savedToken !== "undefined" ? savedToken : null;
  });

  const [loading, setLoading] = useState(true);

  // 4. App start hone par check karo ki token abhi valid hai ya nahi
  useEffect(() => {
    const verifySession = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await authApi.getMe();
        const userData = res.data.data || res.data.user;
        if (res.data.success && userData) {
          setUser(userData);
          localStorage.setItem("hostel_erp_user", JSON.stringify(userData));
        }
      } catch (err) {
        console.error("Session expired:", err);
        logout();
      } finally {
        setLoading(false);
      }
    };
    verifySession();
  }, []);

  // 5. Login helper: state aur localStorage dono update karta hai
  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    if (userData) {
      localStorage.setItem("hostel_erp_user", JSON.stringify(userData));
    }
    if (jwtToken) {
      localStorage.setItem("hostel_erp_token", jwtToken);
    }
  };

  // 6. Logout helper: backend + localStorage + state clear karta hai
  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      // Logout ke waqt network error ignore kar do
    }
    setUser(null);
    setToken(null);
    localStorage.removeItem("hostel_erp_user");
    localStorage.removeItem("hostel_erp_token");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user && !!token,
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 7. Custom hook: kisi bhi component mein const { user, login, logout } = useAuth()
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
