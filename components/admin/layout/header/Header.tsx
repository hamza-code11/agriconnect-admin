// src/components/admin/layout/header/Header.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import AppImage from "@/components/ui/AppImage"; // AppImage import karein
import styles from "./Header.module.css";

// Icons
const Icons = {
  Bell: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  ),
  Sun: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  ),
  Moon: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  ),
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  ),
  User: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
    </svg>
  ),
  Logout: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
  ),
};

type Props = {
  title?: string;
  onMenuClick: () => void;
};

export default function Header({ title = "Dashboard", onMenuClick }: Props) {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Theme logic
  useEffect(() => {
    const savedTheme = (localStorage.getItem("theme") as "light" | "dark") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  // Click outside logic to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // User Initials for fallback avatar
  const getInitials = () => {
    if (!user) return "A";
    return `${user.first_name?.charAt(0) || ""}${user.last_name?.charAt(0) || ""}`.toUpperCase();
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <button className={styles.menuToggleBtn} onClick={onMenuClick}>
          <Icons.Menu />
        </button>
        <h1 className={styles.headerTitle}>{title}</h1>
      </div>

      <div className={styles.headerRight}>
        <button className={styles.iconBtn} onClick={toggleTheme} title="Toggle Theme">
          {theme === "light" ? <Icons.Moon /> : <Icons.Sun />}
        </button>

        <button className={styles.iconBtn}>
          <Icons.Bell />
          <span className={styles.badge}></span>
        </button>

        {/* User Dropdown */}
        <div className={styles.userDropdownWrapper} ref={dropdownRef}>
          <button 
            className={styles.avatarContainer} 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            {/* AppImage Component use kiya */}
            <AppImage
              src={user?.image}
              alt="Avatar"
              className={styles.avatarImage}
              fallbackText={getInitials()}
            />

            <div className={styles.userInfo}>
              <span className={styles.userName}>
                {user ? `${user.first_name} ${user.last_name || ""}` : "Loading..."}
              </span>
              <span className={styles.userRole}>
                {user?.role === "admin" ? "Super Admin" : user?.role || "User"}
              </span>
            </div>
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className={styles.dropdownMenu}>
              <div className={styles.dropdownHeader}>
                <p className={styles.dropdownName}>
                  {user ? `${user.first_name} ${user.last_name || ""}` : "User"}
                </p>
                <p className={styles.dropdownEmail}>{user?.email || ""}</p>
              </div>
              <div className={styles.dropdownDivider} />
              
              <a href="/profile" className={styles.dropdownItem} onClick={() => setIsDropdownOpen(false)}>
                <Icons.User /> My Profile
              </a>
              
              <button onClick={logout} className={styles.dropdownItemLogout}>
                <Icons.Logout /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}