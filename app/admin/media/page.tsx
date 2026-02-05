"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Search,
  Grid,
  List,
  Image as ImageIcon,
  File,
  Trash2,
  Download,
  Copy,
  X,
  Check,
  FolderOpen,
} from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";

// Mock media data
const mockMedia = [
  {
    id: "1",
    name: "hero-banner.webp",
    type: "image",
    size: "245 KB",
    url: "/images/hero.webp",
    uploadedAt: "2026-02-01",
  },
  {
    id: "2",
    name: "service-domestic.webp",
    type: "image",
    size: "189 KB",
    url: "/images/services/domestic.webp",
    uploadedAt: "2026-01-28",
  },
  {
    id: "3",
    name: "service-international.webp",
    type: "image",
    size: "210 KB",
    url: "/images/services/international.webp",
    uploadedAt: "2026-01-28",
  },
  {
    id: "4",
    name: "logo-partner-1.svg",
    type: "image",
    size: "12 KB",
    url: "/logos/partners/iata.svg",
    uploadedAt: "2026-01-25",
  },
  {
    id: "5",
    name: "company-brochure.pdf",
    type: "document",
    size: "2.4 MB",
    url: "/docs/brochure.pdf",
    uploadedAt: "2026-01-20",
  },
  {
    id: "6",
    name: "warehouse-jakarta.webp",
    type: "image",
    size: "320 KB",
    url: "/images/warehouse.webp",
    uploadedAt: "2026-01-15",
  },
];

export default function AdminMediaPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  const filteredMedia = mockMedia.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelect = (id: string) => {
    setSelectedItems((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <AdminShell user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Media Library</h1>
            <p className="text-[var(--text-muted)] mt-1">Manage your images and files</p>
          </div>
          <button onClick={() => setShowUploadModal(true)} className="btn btn-primary btn-md">
            <Upload className="w-5 h-5" />
            Upload Files
          </button>
        </div>

        {/* Toolbar */}
        <div className="surface-card p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-11 w-full"
              />
            </div>
            <div className="flex items-center gap-2">
              {selectedItems.length > 0 && (
                <button className="btn btn-secondary btn-md text-red-500">
                  <Trash2 className="w-5 h-5" />
                  Delete ({selectedItems.length})
                </button>
              )}
              <div className="flex border border-[var(--border-default)] rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-2",
                    viewMode === "grid"
                      ? "bg-[var(--brand-primary)] text-white"
                      : "hover:bg-[var(--surface-muted)]"
                  )}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-2",
                    viewMode === "list"
                      ? "bg-[var(--brand-primary)] text-white"
                      : "hover:bg-[var(--surface-muted)]"
                  )}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Media Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredMedia.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={cn(
                  "surface-card p-2 cursor-pointer group relative",
                  selectedItems.includes(item.id) && "ring-2 ring-[var(--brand-primary)]"
                )}
                onClick={() => toggleSelect(item.id)}
              >
                {/* Checkbox */}
                <div
                  className={cn(
                    "absolute top-3 left-3 w-5 h-5 rounded border-2 flex items-center justify-center z-10 transition-colors",
                    selectedItems.includes(item.id)
                      ? "bg-[var(--brand-primary)] border-[var(--brand-primary)] text-white"
                      : "border-white/50 bg-black/20 group-hover:border-white"
                  )}
                >
                  {selectedItems.includes(item.id) && <Check className="w-3 h-3" />}
                </div>

                {/* Preview */}
                <div className="aspect-square rounded-lg bg-[var(--surface-muted)] flex items-center justify-center overflow-hidden">
                  {item.type === "image" ? (
                    <div className="w-full h-full bg-gradient-to-br from-[var(--brand-primary)]/20 to-[var(--brand-accent)]/20 flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-[var(--text-muted)]" />
                    </div>
                  ) : (
                    <File className="w-12 h-12 text-[var(--text-muted)]" />
                  )}
                </div>

                {/* Info */}
                <div className="mt-2 px-1">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{item.size}</p>
                </div>

                {/* Actions on hover */}
                <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      copyUrl(item.url);
                    }}
                    className="p-1.5 bg-black/50 rounded-lg hover:bg-black/70 text-white"
                    title="Copy URL"
                  >
                    {copiedUrl === item.url ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 bg-black/50 rounded-lg hover:bg-black/70 text-white"
                    title="Download"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="surface-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border-default)]">
                  <th className="w-8 py-4 px-4">
                    <input type="checkbox" className="rounded" />
                  </th>
                  <th className="text-left py-4 px-4 font-medium text-sm text-[var(--text-muted)]">
                    Name
                  </th>
                  <th className="text-left py-4 px-4 font-medium text-sm text-[var(--text-muted)] hidden sm:table-cell">
                    Size
                  </th>
                  <th className="text-left py-4 px-4 font-medium text-sm text-[var(--text-muted)] hidden md:table-cell">
                    Uploaded
                  </th>
                  <th className="text-right py-4 px-4 font-medium text-sm text-[var(--text-muted)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMedia.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-[var(--border-default)] last:border-0 hover:bg-[var(--surface-muted)]"
                  >
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.id)}
                        onChange={() => toggleSelect(item.id)}
                        className="rounded"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-[var(--surface-muted)] flex items-center justify-center">
                          {item.type === "image" ? (
                            <ImageIcon className="w-5 h-5 text-[var(--text-muted)]" />
                          ) : (
                            <File className="w-5 h-5 text-[var(--text-muted)]" />
                          )}
                        </div>
                        <span className="font-medium">{item.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell text-sm text-[var(--text-muted)]">
                      {item.size}
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell text-sm text-[var(--text-muted)]">
                      {item.uploadedAt}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => copyUrl(item.url)}
                          className="p-2 rounded-lg hover:bg-[var(--surface-card)]"
                          title="Copy URL"
                        >
                          {copiedUrl === item.url ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-[var(--text-muted)]" />
                          )}
                        </button>
                        <button
                          className="p-2 rounded-lg hover:bg-[var(--surface-card)]"
                          title="Download"
                        >
                          <Download className="w-4 h-4 text-[var(--text-muted)]" />
                        </button>
                        <button
                          className="p-2 rounded-lg hover:bg-[var(--surface-card)]"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredMedia.length === 0 && (
          <div className="surface-card p-12 text-center">
            <FolderOpen className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-4" />
            <p className="text-[var(--text-muted)]">No files found</p>
          </div>
        )}

        {/* Upload Modal */}
        <AnimatePresence>
          {showUploadModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="surface-card p-6 max-w-lg w-full mx-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">Upload Files</h3>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="p-1 rounded hover:bg-[var(--surface-muted)]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="border-2 border-dashed border-[var(--border-default)] rounded-xl p-8 text-center hover:border-[var(--brand-primary)] transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-4" />
                  <p className="font-medium mb-1">Drop files here or click to upload</p>
                  <p className="text-sm text-[var(--text-muted)]">
                    PNG, JPG, GIF, SVG, WEBP, PDF up to 10MB
                  </p>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="btn btn-secondary btn-md"
                  >
                    Cancel
                  </button>
                  <button className="btn btn-primary btn-md">
                    <Upload className="w-5 h-5" />
                    Upload
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </AdminShell>
  );
}
