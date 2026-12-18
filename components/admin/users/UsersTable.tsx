// src/components/admin/users/UsersTable.tsx
"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import AppImage from "@/components/ui/AppImage";
import { type User, type UserRole } from "@/types/user";
import styles from "./UsersTable.module.css";

const Icons = {
  Dots: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1"></circle>
      <circle cx="19" cy="12" r="1"></circle>
      <circle cx="5" cy="12" r="1"></circle>
    </svg>
  ),
  Eye: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  ),
  Ban: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  Trash: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  ),
};

type Props = {
  users: User[];
  onView: (user: User) => void;
  onToggleStatus: (user: User) => void;
  onDelete: (user: User) => void;
  onApproval: (user: User, status: "approved" | "rejected") => void;
  isActionLoading?: boolean;
};

export default function UsersTable({
  users,
  onView,
  onToggleStatus,
  onDelete,
  onApproval,
  isActionLoading,
}: Props) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0, buttonTop: 0 });
  const [menuOpenAbove, setMenuOpenAbove] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClick = () => setOpenMenuId(null);
    if (openMenuId) {
      document.addEventListener("click", handleClick);
      return () => document.removeEventListener("click", handleClick);
    }
  }, [openMenuId]);

  // Close on scroll
  useEffect(() => {
    const handleScroll = () => setOpenMenuId(null);
    if (openMenuId) {
      window.addEventListener("scroll", handleScroll, true);
      return () => window.removeEventListener("scroll", handleScroll, true);
    }
  }, [openMenuId]);

  const handleMenuToggle = (
    e: React.MouseEvent<HTMLButtonElement>,
    userId: string
  ) => {
    e.stopPropagation();

    if (openMenuId === userId) {
      setOpenMenuId(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const menuWidth = 160;

    const left = Math.min(
      Math.max(10, rect.right - menuWidth),
      window.innerWidth - menuWidth - 10
    );

    setMenuPos({
      top: rect.bottom + 6,
      left,
      buttonTop: rect.top,
    });
    setMenuOpenAbove(false);
    setOpenMenuId(userId);
  };

  // After render — measure actual dropdown, adjust if it overflows
  useLayoutEffect(() => {
    if (!openMenuId || !dropdownRef.current) return;

    const rect = dropdownRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    if (rect.bottom > viewportHeight - 10) {
      // Open above button
      const newTop = menuPos.buttonTop - rect.height - 6;
      if (newTop >= 10) {
        setMenuPos((prev) => ({ ...prev, top: newTop }));
        setMenuOpenAbove(true);
      }
    }
  }, [openMenuId]);

  const getRoleStyle = (role: UserRole) => {
    switch (role) {
      case "Farmer":
        return styles.roleFarmer;
      case "Buyer":
        return styles.roleBuyer;
      case "Labour":
        return styles.roleLabour;
      case "Machinery":
        return styles.roleMachinery;
      default:
        return "";
    }
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

  const activeUser = openMenuId ? users.find((u) => u.id === openMenuId) : null;

  return (
    <>
      <div className={styles.tableScroll}>
        <div className={styles.tableWrapper}>
          {/* Header */}
          <div className={styles.tableHeader}>
            <div>USER</div>
            <div>ROLE</div>
            <div>PHONE</div>
            <div>JOINED</div>
            <div>STATUS</div>
            <div className={styles.textRight}>ACTIONS</div>
          </div>

          {/* Rows */}
          {users.length === 0 ? (
            <div className={styles.emptyState}>No users found.</div>
          ) : (
            users.map((user) => (
              <div key={user.id} className={styles.tableRow}>
                {/* User */}
                <div className={styles.userCell}>
                  <AppImage
                    src={user.avatar}
                    alt={user.name}
                    className={styles.userAvatar}
                    fallbackText={getInitials(user.name)}
                  />
                  <div className={styles.userInfo}>
                    <div className={styles.userName}>{user.name}</div>
                    <div className={styles.userEmail}>{user.email}</div>
                  </div>
                </div>

                {/* Role */}
                <div>
                  <span className={`${styles.roleBadge} ${getRoleStyle(user.role)}`}>
                    {user.role}
                  </span>
                </div>

                {/* Phone */}
                <div className={styles.phoneCell}>{user.phone || "-"}</div>

                {/* Joined */}
                <div className={styles.joinedCell}>{user.joinedDate}</div>

                {/* Status */}
                <div>
                  <span
                    className={`${styles.statusBadge} ${
                      user.isActive ? styles.statusActive : styles.statusSuspended
                    }`}
                  >
                    <span className={styles.statusDot} />
                    {user.isActive ? "Active" : "Suspended"}
                  </span>
                </div>

                {/* Actions */}
                <div className={styles.actionsCell}>
                  <button
                    className={styles.menuBtn}
                    onClick={() => onView(user)}
                    disabled={isActionLoading}
                    title="View User"
                  >
                    <Icons.Eye />
                  </button>

                  {user.status === "pending" ? (
                    <>
                      <button
                        className={`${styles.menuBtn} ${styles.approveBtn}`}
                        onClick={() => onApproval(user, "approved")}
                        disabled={isActionLoading}
                        title="Approve"
                      >
                        <Icons.Check />
                      </button>
                      <button
                        className={`${styles.menuBtn} ${styles.rejectBtn}`}
                        onClick={() => onApproval(user, "rejected")}
                        disabled={isActionLoading}
                        title="Reject"
                      >
                        <Icons.Ban />
                      </button>
                    </>
                  ) : (
                    <button
                      className={`${styles.menuBtn} ${styles.deleteBtn}`}
                      onClick={() => onDelete(user)}
                      disabled={isActionLoading}
                      title="Delete User"
                    >
                      <Icons.Trash />
                    </button>
                  )}

                  <div className={styles.menuWrapper}>
                    <button
                      className={styles.menuBtn}
                      onClick={(e) => handleMenuToggle(e, user.id)}
                      disabled={isActionLoading}
                      title="More"
                    >
                      <Icons.Dots />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Portal dropdown */}
      {openMenuId &&
        activeUser &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={dropdownRef}
            className={styles.dropdown}
            style={{
              top: `${menuPos.top}px`,
              left: `${menuPos.left}px`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.dropdownItem}
              onClick={() => {
                onView(activeUser);
                setOpenMenuId(null);
              }}
            >
              <Icons.Eye /> View
            </button>

            {activeUser.status === "approved" && (
              <button
                className={`${styles.dropdownItem} ${
                  activeUser.isActive ? styles.dropdownItemDanger : ""
                }`}
                onClick={() => {
                  onToggleStatus(activeUser);
                  setOpenMenuId(null);
                }}
              >
                {activeUser.isActive ? (
                  <>
                    <Icons.Ban /> Suspend
                  </>
                ) : (
                  <>
                    <Icons.Check /> Activate
                  </>
                )}
              </button>
            )}

            {activeUser.status === "pending" && (
              <>
                <button
                  className={styles.dropdownItem}
                  onClick={() => {
                    onApproval(activeUser, "approved");
                    setOpenMenuId(null);
                  }}
                >
                  <Icons.Check /> Approve
                </button>
                <button
                  className={`${styles.dropdownItem} ${styles.dropdownItemDanger}`}
                  onClick={() => {
                    onApproval(activeUser, "rejected");
                    setOpenMenuId(null);
                  }}
                >
                  <Icons.Ban /> Reject
                </button>
              </>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
