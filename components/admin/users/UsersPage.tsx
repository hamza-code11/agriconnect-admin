// src/components/admin/users/UsersPage.tsx
"use client";

import { useState } from "react";
import { useUsers } from "@/hooks/useUsers";
import type { User } from "@/types/user";
import Pagination from "@/components/global/Pagination";
import UsersHeader from "./UsersHeader";
import UsersFilters from "./UsersFilters";
import UsersTable from "./UsersTable";
import ViewUserModal from "./ViewUserModal";
import UsersSkeleton from "@/components/admin/skeletons/users/UsersSkeleton"; // Skeleton Import kiya
import styles from "./UsersPage.module.css";

export default function UsersPage() {
  const {
    users,
    isLoading,
    isActionLoading,
    totalPages,
    totalItems,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    activeTab,
    updateTab,
    roleFilter,
    updateRole,
    activeCount,
    suspendedCount,
    handleDelete,
    handleToggleStatus,
  } = useUsers();

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Jab API se data load ho raha ho, toh poora skeleton dikhayein
  if (isLoading) {
    return (
      <div className={styles.container}>
        <UsersSkeleton />
      </div>
    );
  }

    return (
    <div className={styles.container}>
      <UsersHeader />
      
      <UsersFilters 
        searchQuery={searchQuery}
        onSearchChange={updateSearch}
        activeTab={activeTab}
        onTabChange={updateTab}
        activeCount={activeCount}
        suspendedCount={suspendedCount}
        roleFilter={roleFilter}
        onRoleFilterChange={updateRole}
      />

      {/* Yahan humne condition lagai hai */}
      {isLoading ? (
        <UsersSkeleton /> // Ya sirf <UsersTableSkeleton /> agar aapne wo alag import kiya hai
      ) : (
        <UsersTable 
          users={users} 
          onView={setSelectedUser}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDelete}
          isActionLoading={isActionLoading}
        />
      )}

      {!isLoading && totalPages > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={5}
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