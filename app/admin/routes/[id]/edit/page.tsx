"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Plus, X, Plane, Ship, Truck, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const transportModes = [
  { value: "air", label: "Air Freight", icon: Plane },
  { value: "sea", label: "Sea Freight", icon: Ship },
  { value: "land", label: "Land Transport", icon: Truck },
];

// Mock data
const mockRoutes: Record<
  string,
  {
    origin: string;
    destination: string;
    type: "domestic" | "international";
    modes: string[];
    status: "active" | "inactive";
    transitTime: string;
    description: string;
    features: string[];
  }
> = {
  "1": {
    origin: "Jakarta",
    destination: "Singapore",
    type: "international",
    modes: ["air", "sea"],
    status: "active",
    transitTime: "2-3 days",
    description: "Direct freight route between Jakarta and Singapore.",
    features: ["Express delivery", "Door-to-door", "Customs clearance"],
  },
};

export default function EditRoutePage() {
  const router = useRouter();
  const params = useParams();
  const routeId = params.id as string;

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    type: "domestic" as "domestic" | "international",
    modes: [] as string[],
    status: "active" as "active" | "inactive",
    transitTime: "",
    description: "",
    features: [] as string[],
  });

  const [newFeature, setNewFeature] = useState("");

  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  useEffect(() => {
    const loadRoute = async () => {
      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const route = mockRoutes[routeId];
        if (route) {
          setFormData(route);
        }
      } catch (error) {
        console.error("Failed to load route:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadRoute();
  }, [routeId]);

  const toggleMode = (mode: string) => {
    setFormData({
      ...formData,
      modes: formData.modes.includes(mode)
        ? formData.modes.filter((m) => m !== mode)
        : [...formData.modes, mode],
    });
  };

  const addFeature = () => {
    if (newFeature.trim() && !formData.features.includes(newFeature.trim())) {
      setFormData({
        ...formData,
        features: [...formData.features, newFeature.trim()],
      });
      setNewFeature("");
    }
  };

  const removeFeature = (feature: string) => {
    setFormData({
      ...formData,
      features: formData.features.filter((f) => f !== feature),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.warn("Updating route:", formData);
      router.push("/admin/routes");
    } catch (error) {
      console.error("Failed to save route:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      console.warn("Deleting route:", routeId);
      router.push("/admin/routes");
    } catch (error) {
      console.error("Failed to delete route:", error);
    }
  };

  if (isLoading) {
    return (
      <AdminShell user={user}>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin w-8 h-8 border-4 border-[var(--brand-primary)] border-t-transparent rounded-full" />
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell user={user}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/routes"
              className="p-2 rounded-lg hover:bg-[var(--surface-muted)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-display text-2xl font-bold">Edit Route</h1>
              <p className="text-sm text-[var(--text-muted)]">
                {formData.origin} → {formData.destination}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="btn btn-secondary btn-md text-red-500 hover:bg-red-500/10"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button
              type="submit"
              disabled={
                isSubmitting ||
                !formData.origin ||
                !formData.destination ||
                formData.modes.length === 0
              }
              className="btn btn-primary btn-md"
            >
              <Save className="w-5 h-5" />
              Update Route
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Route info */}
            <div className="surface-card p-6">
              <h3 className="font-semibold mb-4">Route Information</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-2">Origin</label>
                  <input
                    type="text"
                    value={formData.origin}
                    onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Destination</label>
                  <input
                    type="text"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Transport Modes */}
            <div className="surface-card p-6">
              <h3 className="font-semibold mb-4">Transport Modes</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {transportModes.map((mode) => (
                  <button
                    key={mode.value}
                    type="button"
                    onClick={() => toggleMode(mode.value)}
                    className={cn(
                      "p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2",
                      formData.modes.includes(mode.value)
                        ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]/10"
                        : "border-[var(--border-default)] hover:border-[var(--brand-primary)]/50"
                    )}
                  >
                    <mode.icon
                      className={cn(
                        "w-8 h-8",
                        formData.modes.includes(mode.value)
                          ? "text-[var(--brand-primary)]"
                          : "text-[var(--text-muted)]"
                      )}
                    />
                    <span className="text-sm font-medium">{mode.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="surface-card p-6">
              <h3 className="font-semibold mb-4">Description</h3>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="input-field"
              />
            </div>

            {/* Features */}
            <div className="surface-card p-6">
              <h3 className="font-semibold mb-4">Route Features</h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                  placeholder="Add a feature..."
                  className="input-field flex-1"
                />
                <button type="button" onClick={addFeature} className="btn btn-secondary btn-md">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {formData.features.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.features.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--surface-muted)] rounded-full text-sm"
                    >
                      {feature}
                      <button
                        type="button"
                        onClick={() => removeFeature(feature)}
                        className="hover:text-red-500"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="surface-card p-6">
              <h3 className="font-semibold mb-4">Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Route Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        type: e.target.value as "domestic" | "international",
                      })
                    }
                    className="input-field"
                  >
                    <option value="domestic">Domestic</option>
                    <option value="international">International</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value as "active" | "inactive" })
                    }
                    className="input-field"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Estimated Transit Time</label>
                  <input
                    type="text"
                    value={formData.transitTime}
                    onChange={(e) => setFormData({ ...formData, transitTime: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Delete modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="surface-card p-6 max-w-md w-full mx-4"
            >
              <h3 className="font-semibold text-lg mb-2">Delete Route?</h3>
              <p className="text-[var(--text-muted)] mb-4">This action cannot be undone.</p>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="btn btn-secondary btn-md"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="btn btn-primary btn-md bg-red-500 hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </form>
    </AdminShell>
  );
}
