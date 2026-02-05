"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
  Package,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Trash2,
  MessageSquare,
} from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";

// Mock leads data
const mockLeads = [
  {
    id: "1",
    name: "PT Maju Bersama",
    email: "procurement@majubersama.co.id",
    phone: "+62 21 1234 5678",
    company: "PT Maju Bersama",
    service: "International Freight",
    origin: "Jakarta",
    destination: "Singapore",
    message: "Need to ship manufacturing equipment, approximately 5 containers.",
    status: "new",
    createdAt: "2026-02-05 10:30",
  },
  {
    id: "2",
    name: "Budi Santoso",
    email: "budi@example.com",
    phone: "+62 812 3456 7890",
    company: "CV Karya Mandiri",
    service: "Domestic Distribution",
    origin: "Surabaya",
    destination: "Jakarta",
    message: "Regular shipment for FMCG products.",
    status: "contacted",
    createdAt: "2026-02-04 14:15",
  },
  {
    id: "3",
    name: "Sarah Chen",
    email: "sarah.chen@globaltech.com",
    phone: "+65 9876 5432",
    company: "Global Tech Pte Ltd",
    service: "Project Cargo",
    origin: "Singapore",
    destination: "Jakarta",
    message: "Heavy machinery transport for new factory setup.",
    status: "qualified",
    createdAt: "2026-02-03 09:00",
  },
  {
    id: "4",
    name: "Ahmad Rahman",
    email: "ahmad@warehouse.id",
    phone: "+62 21 9876 5432",
    company: "Warehouse Solutions",
    service: "Warehousing",
    origin: "Jakarta",
    destination: "-",
    message: "Looking for 500sqm warehouse space.",
    status: "closed",
    createdAt: "2026-02-01 16:45",
  },
];

const statusConfig: Record<
  string,
  { label: string; color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  new: { label: "New", color: "bg-blue-500/10 text-blue-500", icon: Clock },
  contacted: { label: "Contacted", color: "bg-yellow-500/10 text-yellow-500", icon: MessageSquare },
  qualified: { label: "Qualified", color: "bg-green-500/10 text-green-500", icon: CheckCircle },
  closed: { label: "Closed", color: "bg-gray-500/10 text-gray-500", icon: XCircle },
};

export default function AdminLeadsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedLead, setSelectedLead] = useState<(typeof mockLeads)[0] | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  const filteredLeads = mockLeads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || lead.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: mockLeads.length,
    new: mockLeads.filter((l) => l.status === "new").length,
    contacted: mockLeads.filter((l) => l.status === "contacted").length,
    qualified: mockLeads.filter((l) => l.status === "qualified").length,
  };

  return (
    <AdminShell user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold">Leads & Quote Requests</h1>
          <p className="text-[var(--text-muted)] mt-1">Manage incoming quote requests and leads</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Leads", value: stats.total, color: "text-[var(--brand-primary)]" },
            { label: "New", value: stats.new, color: "text-blue-500" },
            { label: "Contacted", value: stats.contacted, color: "text-yellow-500" },
            { label: "Qualified", value: stats.qualified, color: "text-green-500" },
          ].map((stat) => (
            <div key={stat.label} className="surface-card p-4">
              <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
              <p className={cn("text-2xl font-bold mt-1", stat.color)}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Search and filters */}
        <div className="surface-card p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search leads..."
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
                    <label className="text-sm font-medium mr-2">Status:</label>
                    {["all", "new", "contacted", "qualified", "closed"].map((status) => (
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

        {/* Leads table */}
        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border-default)]">
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)]">
                    Contact
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)] hidden md:table-cell">
                    Service
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)] hidden lg:table-cell">
                    Route
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-sm text-[var(--text-muted)]">
                    Status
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
                {filteredLeads.map((lead) => {
                  const StatusIcon = statusConfig[lead.status].icon;
                  return (
                    <motion.tr
                      key={lead.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-[var(--border-default)] last:border-0 hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
                      onClick={() => setSelectedLead(lead)}
                    >
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-medium">{lead.name}</p>
                          <p className="text-sm text-[var(--text-muted)]">{lead.company}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 hidden md:table-cell">
                        <span className="inline-flex items-center gap-1 text-sm">
                          <Package className="w-4 h-4 text-[var(--brand-primary)]" />
                          {lead.service}
                        </span>
                      </td>
                      <td className="py-4 px-6 hidden lg:table-cell">
                        <span className="text-sm">
                          {lead.origin} → {lead.destination}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium",
                            statusConfig[lead.status].color
                          )}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig[lead.status].label}
                        </span>
                      </td>
                      <td className="py-4 px-6 hidden lg:table-cell">
                        <span className="text-sm text-[var(--text-muted)] flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {lead.createdAt}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div
                          className="flex items-center justify-end gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="p-2 rounded-lg hover:bg-[var(--surface-card)]"
                            title="View"
                          >
                            <Eye className="w-4 h-4 text-[var(--text-muted)]" />
                          </button>
                          <a
                            href={`mailto:${lead.email}`}
                            className="p-2 rounded-lg hover:bg-[var(--surface-card)]"
                            title="Email"
                          >
                            <Mail className="w-4 h-4 text-[var(--text-muted)]" />
                          </a>
                          <div className="relative">
                            <button
                              onClick={() => setActiveMenu(activeMenu === lead.id ? null : lead.id)}
                              className="p-2 rounded-lg hover:bg-[var(--surface-card)]"
                            >
                              <MoreVertical className="w-4 h-4 text-[var(--text-muted)]" />
                            </button>
                            <AnimatePresence>
                              {activeMenu === lead.id && (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.95 }}
                                  className="absolute right-0 top-full mt-1 w-40 bg-[var(--surface-card)] border border-[var(--border-default)] rounded-lg shadow-lg z-10 py-1"
                                >
                                  <button className="w-full px-4 py-2 text-left text-sm hover:bg-[var(--surface-muted)] flex items-center gap-2 text-red-500">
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
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredLeads.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[var(--text-muted)]">No leads found</p>
            </div>
          )}
        </div>

        {/* Lead Detail Modal */}
        <AnimatePresence>
          {selectedLead && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="surface-card p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-semibold text-xl">{selectedLead.name}</h3>
                    <p className="text-[var(--text-muted)]">{selectedLead.company}</p>
                  </div>
                  <button
                    onClick={() => setSelectedLead(null)}
                    className="p-2 rounded-lg hover:bg-[var(--surface-muted)]"
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-[var(--surface-muted)] rounded-lg">
                    <Mail className="w-5 h-5 text-[var(--brand-primary)]" />
                    <div>
                      <p className="text-xs text-[var(--text-muted)]">Email</p>
                      <a
                        href={`mailto:${selectedLead.email}`}
                        className="text-sm font-medium hover:text-[var(--brand-primary)]"
                      >
                        {selectedLead.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[var(--surface-muted)] rounded-lg">
                    <Phone className="w-5 h-5 text-[var(--brand-primary)]" />
                    <div>
                      <p className="text-xs text-[var(--text-muted)]">Phone</p>
                      <a
                        href={`tel:${selectedLead.phone}`}
                        className="text-sm font-medium hover:text-[var(--brand-primary)]"
                      >
                        {selectedLead.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[var(--surface-muted)] rounded-lg">
                    <Package className="w-5 h-5 text-[var(--brand-primary)]" />
                    <div>
                      <p className="text-xs text-[var(--text-muted)]">Service</p>
                      <p className="text-sm font-medium">{selectedLead.service}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[var(--surface-muted)] rounded-lg">
                    <MapPin className="w-5 h-5 text-[var(--brand-primary)]" />
                    <div>
                      <p className="text-xs text-[var(--text-muted)]">Route</p>
                      <p className="text-sm font-medium">
                        {selectedLead.origin} → {selectedLead.destination}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-medium mb-2">Message</h4>
                  <p className="p-4 bg-[var(--surface-muted)] rounded-lg text-sm">
                    {selectedLead.message}
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="font-medium mb-2">Update Status</h4>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(statusConfig).map(([key, config]) => (
                      <button
                        key={key}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                          selectedLead.status === key
                            ? config.color
                            : "bg-[var(--surface-muted)] hover:bg-[var(--border-default)]"
                        )}
                      >
                        {config.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setSelectedLead(null)}
                    className="btn btn-secondary btn-md"
                  >
                    Close
                  </button>
                  <a href={`mailto:${selectedLead.email}`} className="btn btn-primary btn-md">
                    <Mail className="w-5 h-5" />
                    Send Email
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </AdminShell>
  );
}
