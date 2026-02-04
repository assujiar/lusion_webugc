"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye, Calendar, Tag } from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";

// Mock posts data
const mockPosts = [
  {
    id: "1",
    title: "Complete Guide to Heavy Equipment Transport in Indonesia",
    category: "project-cargo",
    status: "published",
    author: "Ahmad Sulaiman",
    publishedAt: "2026-02-02",
    views: 1250,
  },
  {
    id: "2",
    title: "Understanding B3/Hazmat Shipping Requirements",
    category: "b3-hazmat",
    status: "published",
    author: "Dr. Siti Rahma",
    publishedAt: "2026-01-30",
    views: 890,
  },
  {
    id: "3",
    title: "Cold Chain Logistics for Pharmaceutical Industry",
    category: "medical",
    status: "published",
    author: "Dr. Michael Chen",
    publishedAt: "2026-01-25",
    views: 654,
  },
  {
    id: "4",
    title: "New Customs Regulations 2026",
    category: "customs",
    status: "draft",
    author: "Admin User",
    publishedAt: null,
    views: 0,
  },
];

const statusColors: Record<string, string> = {
  published: "bg-green-500/10 text-green-500",
  draft: "bg-yellow-500/10 text-yellow-500",
  archived: "bg-gray-500/10 text-gray-500",
};

const categoryColors: Record<string, string> = {
  "project-cargo": "#FF4600",
  "b3-hazmat": "#E63946",
  customs: "#FF9F1C",
  medical: "#2A9D8F",
  warehouse: "#264653",
  "industry-news": "#6C757D",
};

export default function AdminPostsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  // Filter posts
  const filteredPosts = mockPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || post.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminShell user={user}>
      <div className="space-y-6">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Posts</h1>
            <p className="text-[var(--text-muted)] mt-1">Manage your articles and blog posts</p>
          </div>
          <Link href="/admin/posts/new" className="btn btn-primary btn-md">
            <Plus className="w-5 h-5" />
            New Post
          </Link>
        </div>

        {/* Search and filters */}
        <div className="surface-card p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-11 w-full"
              />
            </div>

            {/* Filter button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "btn btn-secondary btn-md",
                showFilters && "bg-[var(--brand-primary)] text-white"
              )}
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Expandable filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-[var(--border-default)]">
                  <div className="flex flex-wrap gap-2">
                    <label className="text-sm font-medium mr-2">Status:</label>
                    {["all", "published", "draft", "archived"].map((status) => (
                      <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={cn(
                          "px-3 py-1 rounded-full text-sm font-medium transition-colors",
                          filterStatus === status
                            ? "bg-[var(--brand-primary)] text-white"
                            : "bg-[var(--surface-muted)] text-[var(--text-muted)] hover:bg-[var(--border-default)]"
                        )}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Posts table */}
        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border-default)]">
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)]">
                    Title
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)] hidden md:table-cell">
                    Category
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)]">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)] hidden lg:table-cell">
                    Author
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)] hidden lg:table-cell">
                    Date
                  </th>
                  <th className="text-right py-4 px-6 font-medium text-sm text-[var(--text-muted)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((post) => (
                  <motion.tr
                    key={post.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-[var(--border-default)] last:border-0 hover:bg-[var(--surface-muted)] transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-1 h-10 rounded-full"
                          style={{
                            backgroundColor: categoryColors[post.category] || "#6C757D",
                          }}
                        />
                        <div className="min-w-0">
                          <p className="font-medium truncate max-w-xs">{post.title}</p>
                          <p className="text-sm text-[var(--text-muted)] md:hidden">
                            {post.category.replace("-", " ")}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 hidden md:table-cell">
                      <span className="inline-flex items-center gap-1 text-sm text-[var(--text-muted)]">
                        <Tag className="w-4 h-4" />
                        {post.category.replace("-", " ")}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={cn(
                          "inline-flex px-2.5 py-1 rounded-full text-xs font-medium",
                          statusColors[post.status]
                        )}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 hidden lg:table-cell">
                      <span className="text-sm">{post.author}</span>
                    </td>
                    <td className="py-4 px-6 hidden lg:table-cell">
                      <span className="text-sm text-[var(--text-muted)] flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.publishedAt || "Draft"}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2 relative">
                        {/* Quick actions */}
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="p-2 rounded-lg hover:bg-[var(--surface-card)] transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4 text-[var(--text-muted)]" />
                        </Link>

                        {post.status === "published" && (
                          <a
                            href={`/id/resources/${post.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg hover:bg-[var(--surface-card)] transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4 text-[var(--text-muted)]" />
                          </a>
                        )}

                        {/* More menu */}
                        <div className="relative">
                          <button
                            onClick={() => setActiveMenu(activeMenu === post.id ? null : post.id)}
                            className="p-2 rounded-lg hover:bg-[var(--surface-card)] transition-colors"
                          >
                            <MoreVertical className="w-4 h-4 text-[var(--text-muted)]" />
                          </button>

                          <AnimatePresence>
                            {activeMenu === post.id && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="absolute right-0 top-full mt-1 w-40 bg-[var(--surface-card)] border border-[var(--border-default)] rounded-lg shadow-lg z-10 py-1"
                              >
                                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[var(--surface-muted)] transition-colors flex items-center gap-2">
                                  <Eye className="w-4 h-4" />
                                  Preview
                                </button>
                                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[var(--surface-muted)] transition-colors flex items-center gap-2 text-red-500">
                                  <Trash2 className="w-4 h-4" />
                                  Delete
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty state */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[var(--text-muted)]">No posts found</p>
              <Link href="/admin/posts/new" className="btn btn-primary btn-sm mt-4">
                Create your first post
              </Link>
            </div>
          )}
        </div>

        {/* Pagination placeholder */}
        {filteredPosts.length > 0 && (
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--text-muted)]">
              Showing {filteredPosts.length} of {mockPosts.length} posts
            </p>
            <div className="flex gap-2">
              <button
                disabled
                className="px-4 py-2 rounded-lg border border-[var(--border-default)] text-sm disabled:opacity-50"
              >
                Previous
              </button>
              <button
                disabled
                className="px-4 py-2 rounded-lg border border-[var(--border-default)] text-sm disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
