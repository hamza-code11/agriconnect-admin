"use client";

import Sidebar from "../sidebar/Sidebar";
import Header from "../header/Header";
import styles from "./AppShell.module.css";

type Props = {
  children: React.ReactNode;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onCloseSidebar: () => void;
};

export default function AppShell({
  children,
  isSidebarOpen,
  onToggleSidebar,
  onCloseSidebar,
}: Props) {
  return (
    <div className={styles.shell}>
      {isSidebarOpen && (
        <div className={styles.overlay} onClick={onCloseSidebar} />
      )}

      <Sidebar isOpen={isSidebarOpen} onClose={onCloseSidebar} />

      <div className={styles.mainArea}>
        <Header onMenuClick={onToggleSidebar} />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
