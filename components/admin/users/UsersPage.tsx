"use client";

import { useState } from "react";
import { useUsers } from "@/hooks/useUsers";
import type { User } from "@/types/user";
import Pagination from "@/components/global/Pagination";
import UsersHeader from "./UsersHeader";
import UsersFilters from "./UsersFilters";
import UsersTable from "./UsersTable";
import ViewUserModal from "./ViewUserModal";
import UsersSkeleton from "@/components/admin/skeletons/users/UsersSkeleton";
import styles from "./UsersPage.module.css";

export default function UsersPage() {
  const {
    users,
    isLoading,
    isActionLoading,
    totalPages,
    totalItems,
    pendingCount,
    approvedCount,
    rejectedCount,
    currentPage,
    setCurrentPage,
    searchQuery,
    updateSearch,
    activeTab,
    updateTab,
    roleFilter,
    updateRole,
    handleDelete,
    handleToggleStatus,
    handleApproval,
    activeCount,
    suspendedCount,
    availabilityTab,
    updateAvailability,
  } = useUsers();

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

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
        pendingCount={pendingCount}
        approvedCount={approvedCount}
        rejectedCount={rejectedCount}
        roleFilter={roleFilter}
        onRoleFilterChange={updateRole}
        availabilityTab={availabilityTab}
        onAvailabilityChange={updateAvailability}
        activeCount={activeCount}
        suspendedCount={suspendedCount}
      />

      <UsersTable
        users={users}
        onView={setSelectedUser}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
        onApproval={handleApproval} // Naya prop
        isActionLoading={isActionLoading}
      />

      {totalPages > 0 && (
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
