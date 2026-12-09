// src/components/admin/users/UsersPage.tsx
"use client";

import { useMemo, useState } from "react";
import Pagination from "@/components/global/Pagination";
import UsersHeader from "./UsersHeader";
import UsersFilters from "./UsersFilters";
import UsersTable, { type User } from "./UsersTable";
import ViewUserModal from "./ViewUserModal";
import styles from "./UsersPage.module.css";

type UserRoleFilter = "All" | "Farmer" | "Buyer" | "Labour" | "Machinery";

const MOCK_USERS: User[] = [
  { id: "1", name: "Ramesh Kumar", email: "ramesh@example.com", phone: "0300 1234567", role: "Farmer", avatar: "https://i.pravatar.cc/150?img=11", isActive: true, joinedDate: "12 Jan 2024" },
  { id: "2", name: "Ali Ahmed", email: "ali@example.com", phone: "0300 7654321", role: "Buyer", avatar: "https://i.pravatar.cc/150?img=12", isActive: true, joinedDate: "15 Jan 2024" },
  { id: "3", name: "Gurpreet Singh", email: "gurpreet@example.com", phone: "0301 1122334", role: "Farmer", avatar: "https://i.pravatar.cc/150?img=13", isActive: false, joinedDate: "20 Jan 2024" },
  { id: "4", name: "Hamza Ali", email: "hamza@example.com", phone: "0302 5566778", role: "Labour", avatar: "https://i.pravatar.cc/150?img=14", isActive: true, joinedDate: "25 Jan 2024" },
  { id: "5", name: "Suresh Patel", email: "suresh@example.com", phone: "0303 9988776", role: "Machinery", avatar: "https://i.pravatar.cc/150?img=15", isActive: true, joinedDate: "01 Feb 2024" },
  { id: "6", name: "Bilal Khan", email: "bilal@example.com", phone: "0304 4455667", role: "Buyer", avatar: "https://i.pravatar.cc/150?img=16", isActive: false, joinedDate: "05 Feb 2024" },
  { id: "7", name: "Ahmed Raza", email: "ahmed@example.com", phone: "0305 1122334", role: "Farmer", avatar: "https://i.pravatar.cc/150?img=17", isActive: true, joinedDate: "10 Feb 2024" },
  { id: "8", name: "Zain Ali", email: "zain@example.com", phone: "0306 2233445", role: "Labour", avatar: "https://i.pravatar.cc/150?img=18", isActive: false, joinedDate: "15 Feb 2024" },
];

const ITEMS_PER_PAGE = 5;

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"active" | "suspended">("active");
  const [roleFilter, setRoleFilter] = useState<UserRoleFilter>("All"); // 👈 Naya State
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [usersList, setUsersList] = useState<User[]>(MOCK_USERS);

  // Filter Logic
  const filteredUsers = useMemo(() => {
    return usersList.filter((user) => {
      const matchSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTab = activeTab === "active" ? user.isActive : !user.isActive;
      const matchRole = roleFilter === "All" || user.role === roleFilter; // 👈 Role Filter
      
      return matchSearch && matchTab && matchRole;
    });
  }, [usersList, searchQuery, activeTab, roleFilter]);

  // Counts
  const activeCount = usersList.filter(u => u.isActive).length;
  const suspendedCount = usersList.filter(u => !u.isActive).length;

  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handlers
  const handleTabChange = (tab: "active" | "suspended") => {
    setActiveTab(tab);
    setCurrentPage(1);
  };
  
  const handleSearchChange = (v: string) => {
    setSearchQuery(v);
    setCurrentPage(1);
  };

  const handleRoleFilterChange = (role: UserRoleFilter) => { // 👈 Naya Handler
    setRoleFilter(role);
    setCurrentPage(1);
  };

  const handleToggleStatus = (user: User) => {
    setUsersList(prev => prev.map(u => 
      u.id === user.id ? { ...u, isActive: !u.isActive } : u
    ));
  };

  const handleDelete = (user: User) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      setUsersList(prev => prev.filter(u => u.id !== user.id));
    }
  };

  return (
    <div className={styles.container}>
      <UsersHeader />
      
      <UsersFilters 
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        activeCount={activeCount}
        suspendedCount={suspendedCount}
        roleFilter={roleFilter}
        onRoleFilterChange={handleRoleFilterChange} // 👈 Pass Kiya
      />

      <UsersTable 
        users={paginatedUsers} 
        onView={setSelectedUser}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
      />

      {totalPages > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredUsers.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      )}

      <ViewUserModal 
        user={selectedUser} 
        onClose={() => setSelectedUser(null)} 
      />
    </div>
  );
}
