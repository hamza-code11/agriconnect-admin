// src/components/admin/queries/QueriesPage.tsx
"use client";

import { useMemo, useState } from "react";
import Pagination from "@/components/global/Pagination";
import QueriesHeader from "./QueriesHeader";
import QueriesFilters from "./QueriesFilters";
import QueryCard, { type Query } from "./QueryCard";
import QueryDetailModal from "./QueryDetailModal";
import styles from "./QueriesPage.module.css";

type QueryStatus = "Pending" | "Resolved";
type UserRole = "Farmer" | "Buyer" | "Labour" | "Machinery";

// Multi Image + Multi Audio Mock Data
const MOCK_QUERIES: Query[] = [
  {
    id: "q1",
    user: { name: "Ramesh Kumar", role: "Farmer", avatar: "https://i.pravatar.cc/150?img=11", phone: "03001234567" },
    subject: "Crop payment issue",
    description: "I sold 50qtl wheat to a buyer but haven't received payment yet. Please look into this matter.",
    images: [
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop",
    ],
    audioUrls: [
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    ],
    date: "Today, 10:30 AM",
    status: "Pending",
  },
  {
    id: "q2",
    user: { name: "Ali Ahmed", role: "Buyer", avatar: "https://i.pravatar.cc/150?img=12", phone: "03007654321" },
    subject: "Wrong crop delivered",
    description: "I ordered Basmati Rice but received IRRI Rice. Need refund or replacement.",
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?q=80&w=200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596003906949-67221c37965c?q=80&w=200&auto=format&fit=crop",
    ],
    audioUrls: [],
    date: "Yesterday, 4:15 PM",
    status: "Pending",
  },
  {
    id: "q3",
    user: { name: "Hamza Ali", role: "Labour", avatar: "https://i.pravatar.cc/150?img=14", phone: "03025566778" },
    subject: "Farmer not paying wages",
    description: "I worked for 2 days at Ramesh's farm but he is refusing to pay my wages.",
    images: [],
    audioUrls: ["https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"],
    date: "2 days ago",
    status: "Resolved",
  },
  {
    id: "q4",
    user: { name: "Suresh Patel", role: "Machinery", avatar: "https://i.pravatar.cc/150?img=15", phone: "03039988776" },
    subject: "Tractor damaged by buyer",
    description: "My tractor was returned damaged after rental. Need compensation.",
    images: ["https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c1c?q=80&w=200&auto=format&fit=crop"],
    audioUrls: [],
    date: "3 days ago",
    status: "Pending",
  },
  {
    id: "q5",
    user: { name: "Bilal Khan", role: "Buyer", avatar: "https://i.pravatar.cc/150?img=16", phone: "03044455667" },
    subject: "Delivery delayed",
    description: "My order was supposed to arrive 2 days ago but still not delivered.",
    images: [],
    audioUrls: ["https://www.soundhelix.com/examples/mp3/SoundHelix-1.mp3"],
    date: "4 days ago",
    status: "Resolved",
  },
];

const ITEMS_PER_PAGE = 4;

export default function QueriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | QueryStatus>("All");
  const [roleFilter, setRoleFilter] = useState<"All" | UserRole>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [queriesList, setQueriesList] = useState<Query[]>(MOCK_QUERIES);
  const [selectedQuery, setSelectedQuery] = useState<Query | null>(null);

  // Filter Logic
  const filteredQueries = useMemo(() => {
    return queriesList.filter((q) => {
      const matchSearch = q.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.user.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus = statusFilter === "All" || q.status === statusFilter;
      const matchRole = roleFilter === "All" || q.user.role === roleFilter;
      return matchSearch && matchStatus && matchRole;
    });
  }, [queriesList, searchQuery, statusFilter, roleFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredQueries.length / ITEMS_PER_PAGE);
  const paginatedQueries = filteredQueries.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleResolve = (id: string) => {
    setQueriesList(prev => prev.map(q => 
      q.id === id ? { ...q, status: "Resolved" as QueryStatus } : q
    ));
  };

  return (
    <div className={styles.container}>
      <QueriesHeader />
      
      <QueriesFilters 
        searchQuery={searchQuery}
        onSearchChange={(v) => { setSearchQuery(v); setCurrentPage(1); }}
        statusFilter={statusFilter}
        onStatusChange={(s) => { setStatusFilter(s); setCurrentPage(1); }}
        roleFilter={roleFilter}
        onRoleChange={(r) => { setRoleFilter(r); setCurrentPage(1); }}
      />

      <div className={styles.grid}>
        {paginatedQueries.length > 0 ? (
          paginatedQueries.map((query) => (
            <QueryCard 
              key={query.id} 
              query={query} 
              onResolve={handleResolve}
              onView={setSelectedQuery}
            />
          ))
        ) : (
          <div className={styles.empty}>No queries found.</div>
        )}
      </div>

      {totalPages > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredQueries.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      )}

      <QueryDetailModal 
        query={selectedQuery}
        onClose={() => setSelectedQuery(null)}
        onResolve={handleResolve}
      />
    </div>
  );
}
