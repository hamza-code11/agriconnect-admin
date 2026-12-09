// src/context/AuthContext.tsx
"use client";

import { createContext, useContext, useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

type User = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: string;
  image: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: User) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  // Strict mode ki double mounting se bachne ke liye ref
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;

    const initAuth = async () => {
      const token = localStorage.getItem("auth_token");
      const storedUser = localStorage.getItem("auth_user");

      if (token && storedUser) {
        // Pehle local storage se user set karein (fast UI)
        if (isMounted.current) setUser(JSON.parse(storedUser));

        try {
          // Backend se verify karein
          const res = await api.get("/user");
          
          if (isMounted.current) {
            setUser(res.data.user);
            localStorage.setItem("auth_user", JSON.stringify(res.data.user));
          }
        } catch (error) {
          // Agar token invalid hai, toh logout karein
          if (isMounted.current) {
            localStorage.removeItem("auth_token");
            localStorage.removeItem("auth_user");
            setUser(null);
            router.push("/login");
          }
        }
      }
      
      // Loading state ko sirf tab false karein jab process mukammal ho
      if (isMounted.current) {
        setLoading(false);
      }
    };

    initAuth();

    return () => {
      // Component unmount hone par cleanup
      isMounted.current = false;
    };
  }, [router]);

  const login = (token: string, userData: User) => {
    localStorage.setItem("auth_token", token);
    localStorage.setItem("auth_user", JSON.stringify(userData));
    setUser(userData);
    router.push("/dashboard");
  };

  const logout = async () => {
    try {
      await api.post("/logout");
    } catch (error) {
      // Ignore logout errors
    }
    
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    setUser(null);
    router.push("/login");
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem("auth_user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
