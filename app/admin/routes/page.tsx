"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  MapPin,
  Plane,
  Ship,
  Truck,
  ArrowRight,
} from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";

// Mock routes data
const mockRoutes = [
  {
    id: "1",
    origin: "Jakarta",
    destination: "Singapore",
    type: "international",
    modes: ["air", "sea"],
    status: "active",
    transits: 0,
  },
  {
    id: "2",
    origin: "Jakarta",
    destination: "Surabaya",
    type: "domestic",
    modes: ["air", "land", "sea"],
    status: "active",
    transits: 0,
  },
  {
    id: "3",
    origin: "Jakarta",
    destination: "Medan",
    type: "domestic",
    modes: ["air", "sea"],
    status: "active",
    transits: 1,
  },
  {
    id: "4",
    origin: "Surabaya",
    destination: "Makassar",
    type: "domestic",
    modes: ["sea", "land"],
    status: "inactive",
    transits: 0,
  },
];

const modeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  air: Plane,
  sea: Ship,
  land: Truck,
};

const statusColors: Record<string, string> = {
  active: "bg-green-500/10 text-green-500",
  inactive: "bg-gray-500/10 text-gray-500",
};

export default function AdminRoutesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  const filteredRoutes = mockRoutes.filter((route) => {
    const matchesSearch =
      route.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      route.destination.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || route.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <AdminShell user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Routes</h1>
            <p className="text-[var(--text-muted)] mt-1">Manage shipping routes</p>
          </div>
          <Link href="/admin/routes/new" className="btn btn-primary btn-md">
            <Plus className="w-5 h-5" />
            New Route
          </Link>
        </div>

        {/* Search and filters */}
        <div className="surface-card p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search routes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-11 w-full"
              />
            </div>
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
                    <label className="text-sm font-medium mr-2">Type:</label>
                    {["all", "domestic", "international"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={cn(
                          "px-3 py-1 rounded-full text-sm font-medium transition-colors",
                          filterType === type
                            ? "bg-[var(--brand-primary)] text-white"
                            : "bg-[var(--surface-muted)] text-[var(--text-muted)] hover:bg-[var(--border-default)]"
                        )}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Routes table */}
        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border-default)]">
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)]">
                    Route
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)] hidden md:table-cell">
                    Type
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)] hidden lg:table-cell">
                    Modes
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)]">
                    Status
                  </th>
                  <th className="text-right py-4 px-6 font-medium text-sm text-[var(--text-muted)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredRoutes.map((route) => (
                  <motion.tr
                    key={route.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-[var(--border-default)] last:border-0 hover:bg-[var(--surface-muted)] transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[var(--brand-primary)]" />
                        <span className="font-medium">{route.origin}</span>
                        <ArrowRight className="w-4 h-4 text-[var(--text-muted)]" />
                        <span className="font-medium">{route.destination}</span>
                        {route.transits > 0 && (
                          <span className="text-xs text-[var(--text-muted)]">
                            ({route.transits} transit)
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 hidden md:table-cell">
                      <span className="capitalize text-sm">{route.type}</span>
                    </td>
                    <td className="py-4 px-6 hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        {route.modes.map((mode) => {
                          const Icon = modeIcons[mode];
                          return Icon ? (
                            <div
                              key={mode}
                              title={mode}
                              className="p-1 rounded bg-[var(--surface-muted)]"
                            >
                              <Icon className="w-4 h-4 text-[var(--text-muted)]" />
                            </div>
                          ) : null;
                        })}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={cn(
                          "inline-flex px-2.5 py-1 rounded-full text-xs font-medium",
                          statusColors[route.status]
                        )}
                      >
                        {route.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2 relative">
                        <Link
                          href={`/admin/routes/${route.id}/edit`}
                          className="p-2 rounded-lg hover:bg-[var(--surface-card)] transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4 text-[var(--text-muted)]" />
                        </Link>
                        <a
                          href={`/id/routes/${route.origin.toLowerCase()}-${route.destination.toLowerCase()}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg hover:bg-[var(--surface-card)] transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4 text-[var(--text-muted)]" />
                        </a>
                        <div className="relative">
                          <button
                            onClick={() => setActiveMenu(activeMenu === route.id ? null : route.id)}
                            className="p-2 rounded-lg hover:bg-[var(--surface-card)] transition-colors"
                          >
                            <MoreVertical className="w-4 h-4 text-[var(--text-muted)]" />
                          </button>
                          <AnimatePresence>
                            {activeMenu === route.id && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="absolute right-0 top-full mt-1 w-40 bg-[var(--surface-card)] border border-[var(--border-default)] rounded-lg shadow-lg z-10 py-1"
                              >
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

          {filteredRoutes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[var(--text-muted)]">No routes found</p>
              <Link href="/admin/routes/new" className="btn btn-primary btn-sm mt-4">
                Create your first route
              </Link>
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredRoutes.length > 0 && (
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--text-muted)]">
              Showing {filteredRoutes.length} of {mockRoutes.length} routes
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
