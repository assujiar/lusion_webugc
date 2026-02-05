"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Save,
  Globe,
  Mail,
  Phone,
  MapPin,
  Bell,
  Shield,
  Database,
  Key,
  User,
  Building,
} from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);

  const [settings, setSettings] = useState({
    // General
    siteName: "UGC Logistics",
    siteDescription: "Your trusted logistics partner in Indonesia",
    defaultLanguage: "id",
    timezone: "Asia/Jakarta",
    // Contact
    email: "info@ugcargo.co.id",
    phone: "+62 21 1234 5678",
    whatsapp: "+62 812 3456 7890",
    address: "Jl. Example No. 123, Jakarta 12345",
    // Social
    facebook: "https://facebook.com/ugclogistics",
    instagram: "https://instagram.com/ugclogistics",
    linkedin: "https://linkedin.com/company/ugclogistics",
    // SEO
    metaTitle: "UGC Logistics - Freight Forwarding & Logistics Services",
    metaDescription:
      "Professional freight forwarding and logistics services across Indonesia and Southeast Asia.",
    // Notifications
    emailNotifications: true,
    leadNotifications: true,
    weeklyReport: true,
  });

  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  const tabs = [
    { id: "general", label: "General", icon: Globe },
    { id: "contact", label: "Contact", icon: Phone },
    { id: "seo", label: "SEO", icon: Globe },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.warn("Saving settings:", settings);
    } catch (error) {
      console.error("Failed to save settings:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AdminShell user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Settings</h1>
            <p className="text-[var(--text-muted)] mt-1">Manage your site configuration</p>
          </div>
          <button onClick={handleSave} disabled={isSaving} className="btn btn-primary btn-md">
            <Save className="w-5 h-5" />
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Tabs */}
          <div className="surface-card p-2 h-fit">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                    activeTab === tab.id
                      ? "bg-[var(--brand-primary)] text-white"
                      : "hover:bg-[var(--surface-muted)] text-[var(--text-muted)]"
                  )}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="surface-card p-6"
            >
              {activeTab === "general" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Building className="w-6 h-6 text-[var(--brand-primary)]" />
                    <h2 className="font-semibold text-lg">General Settings</h2>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">Site Name</label>
                      <input
                        type="text"
                        value={settings.siteName}
                        onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Default Language</label>
                      <select
                        value={settings.defaultLanguage}
                        onChange={(e) =>
                          setSettings({ ...settings, defaultLanguage: e.target.value })
                        }
                        className="input-field"
                      >
                        <option value="id">Bahasa Indonesia</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Site Description</label>
                    <textarea
                      value={settings.siteDescription}
                      onChange={(e) =>
                        setSettings({ ...settings, siteDescription: e.target.value })
                      }
                      rows={3}
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Timezone</label>
                    <select
                      value={settings.timezone}
                      onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                      className="input-field"
                    >
                      <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                      <option value="Asia/Makassar">Asia/Makassar (WITA)</option>
                      <option value="Asia/Jayapura">Asia/Jayapura (WIT)</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === "contact" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Phone className="w-6 h-6 text-[var(--brand-primary)]" />
                    <h2 className="font-semibold text-lg">Contact Information</h2>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Email
                      </label>
                      <input
                        type="email"
                        value={settings.email}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={settings.phone}
                        onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">WhatsApp Number</label>
                    <input
                      type="tel"
                      value={settings.whatsapp}
                      onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      Address
                    </label>
                    <textarea
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                      rows={3}
                      className="input-field"
                    />
                  </div>

                  <div className="pt-4 border-t border-[var(--border-default)]">
                    <h3 className="font-medium mb-4">Social Media</h3>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-sm font-medium mb-2">Facebook</label>
                        <input
                          type="url"
                          value={settings.facebook}
                          onChange={(e) => setSettings({ ...settings, facebook: e.target.value })}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Instagram</label>
                        <input
                          type="url"
                          value={settings.instagram}
                          onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">LinkedIn</label>
                        <input
                          type="url"
                          value={settings.linkedin}
                          onChange={(e) => setSettings({ ...settings, linkedin: e.target.value })}
                          className="input-field"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "seo" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Globe className="w-6 h-6 text-[var(--brand-primary)]" />
                    <h2 className="font-semibold text-lg">SEO Settings</h2>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Default Meta Title</label>
                    <input
                      type="text"
                      value={settings.metaTitle}
                      onChange={(e) => setSettings({ ...settings, metaTitle: e.target.value })}
                      className="input-field"
                    />
                    <p className="text-xs text-[var(--text-muted)] mt-1">
                      {settings.metaTitle.length}/60 characters
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Default Meta Description
                    </label>
                    <textarea
                      value={settings.metaDescription}
                      onChange={(e) =>
                        setSettings({ ...settings, metaDescription: e.target.value })
                      }
                      rows={3}
                      className="input-field"
                    />
                    <p className="text-xs text-[var(--text-muted)] mt-1">
                      {settings.metaDescription.length}/160 characters
                    </p>
                  </div>

                  <div className="p-4 bg-[var(--surface-muted)] rounded-lg">
                    <h4 className="font-medium mb-2">Search Preview</h4>
                    <div className="space-y-1">
                      <p className="text-[#1a0dab] text-lg">{settings.metaTitle || "Page Title"}</p>
                      <p className="text-green-700 text-sm">https://ugcargo.co.id</p>
                      <p className="text-sm text-gray-600">
                        {settings.metaDescription || "Page description..."}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Bell className="w-6 h-6 text-[var(--brand-primary)]" />
                    <h2 className="font-semibold text-lg">Notification Settings</h2>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        key: "emailNotifications",
                        label: "Email Notifications",
                        desc: "Receive email notifications for important updates",
                      },
                      {
                        key: "leadNotifications",
                        label: "New Lead Alerts",
                        desc: "Get notified when new quote requests come in",
                      },
                      {
                        key: "weeklyReport",
                        label: "Weekly Report",
                        desc: "Receive weekly analytics summary",
                      },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between p-4 bg-[var(--surface-muted)] rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings[item.key as keyof typeof settings] as boolean}
                            onChange={(e) =>
                              setSettings({ ...settings, [item.key]: e.target.checked })
                            }
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Shield className="w-6 h-6 text-[var(--brand-primary)]" />
                    <h2 className="font-semibold text-lg">Security Settings</h2>
                  </div>

                  <div className="p-4 bg-[var(--surface-muted)] rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <User className="w-5 h-5 text-[var(--brand-primary)]" />
                      <div>
                        <p className="font-medium">Current User</p>
                        <p className="text-sm text-[var(--text-muted)]">{user.email}</p>
                      </div>
                    </div>
                    <button className="btn btn-secondary btn-sm">
                      <Key className="w-4 h-4" />
                      Change Password
                    </button>
                  </div>

                  <div className="p-4 bg-[var(--surface-muted)] rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <Database className="w-5 h-5 text-[var(--brand-primary)]" />
                      <div>
                        <p className="font-medium">Data Export</p>
                        <p className="text-sm text-[var(--text-muted)]">Download all your data</p>
                      </div>
                    </div>
                    <button className="btn btn-secondary btn-sm">Export Data</button>
                  </div>

                  <div className="p-4 border border-red-500/20 bg-red-500/5 rounded-lg">
                    <p className="font-medium text-red-500 mb-2">Danger Zone</p>
                    <p className="text-sm text-[var(--text-muted)] mb-4">
                      These actions are irreversible. Please be careful.
                    </p>
                    <button className="btn btn-secondary btn-sm text-red-500 hover:bg-red-500/10">
                      Delete All Data
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
