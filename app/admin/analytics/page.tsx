"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  MousePointer,
  Clock,
  Globe,
  Smartphone,
  Monitor,
  ArrowUpRight,
} from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";

// Mock analytics data
const overviewStats = [
  {
    label: "Total Visitors",
    value: "12,458",
    change: "+12.5%",
    changeType: "increase",
    icon: Users,
  },
  { label: "Page Views", value: "45,892", change: "+8.3%", changeType: "increase", icon: Eye },
  {
    label: "Bounce Rate",
    value: "42.3%",
    change: "-3.2%",
    changeType: "decrease",
    icon: MousePointer,
  },
  { label: "Avg. Session", value: "3m 24s", change: "+15.1%", changeType: "increase", icon: Clock },
];

const topPages = [
  { path: "/", title: "Home", views: 8420, percentage: 35 },
  { path: "/services", title: "Services", views: 5230, percentage: 22 },
  { path: "/quote", title: "Request Quote", views: 3150, percentage: 13 },
  { path: "/about", title: "About Us", views: 2840, percentage: 12 },
  { path: "/contact", title: "Contact", views: 2100, percentage: 9 },
];

const trafficSources = [
  { source: "Organic Search", visits: 5420, percentage: 45, color: "#FF4600" },
  { source: "Direct", visits: 3240, percentage: 27, color: "#FF9F1C" },
  { source: "Social Media", visits: 1890, percentage: 16, color: "#2A9D8F" },
  { source: "Referral", visits: 1450, percentage: 12, color: "#264653" },
];

const deviceStats = [
  { device: "Desktop", icon: Monitor, percentage: 58, color: "#FF4600" },
  { device: "Mobile", icon: Smartphone, percentage: 38, color: "#FF9F1C" },
  { device: "Tablet", icon: Monitor, percentage: 4, color: "#2A9D8F" },
];

const topCountries = [
  { country: "Indonesia", flag: "🇮🇩", visits: 8540, percentage: 68 },
  { country: "Singapore", flag: "🇸🇬", visits: 1890, percentage: 15 },
  { country: "Malaysia", flag: "🇲🇾", visits: 980, percentage: 8 },
  { country: "Australia", flag: "🇦🇺", visits: 620, percentage: 5 },
  { country: "Others", flag: "🌍", visits: 428, percentage: 4 },
];

export default function AdminAnalyticsPage() {
  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  return (
    <AdminShell user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Analytics</h1>
            <p className="text-[var(--text-muted)] mt-1">Website performance overview</p>
          </div>
          <select className="input-field w-auto">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
        </div>

        {/* Overview Stats */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {overviewStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="surface-card p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <div
                    className={cn(
                      "flex items-center gap-1 mt-2 text-sm",
                      stat.changeType === "increase" ? "text-green-500" : "text-red-500"
                    )}
                  >
                    {stat.changeType === "increase" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[var(--brand-primary)]/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-[var(--brand-primary)]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Traffic Chart Placeholder */}
          <div className="surface-card p-6">
            <h3 className="font-semibold mb-4">Traffic Overview</h3>
            <div className="h-64 bg-[var(--surface-muted)] rounded-lg flex items-center justify-center">
              <div className="text-center text-[var(--text-muted)]">
                <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Chart visualization</p>
                <p className="text-sm">Connect analytics provider</p>
              </div>
            </div>
          </div>

          {/* Traffic Sources */}
          <div className="surface-card p-6">
            <h3 className="font-semibold mb-4">Traffic Sources</h3>
            <div className="space-y-4">
              {trafficSources.map((source) => (
                <div key={source.source}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{source.source}</span>
                    <span className="text-sm text-[var(--text-muted)]">
                      {source.visits.toLocaleString()} ({source.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 bg-[var(--surface-muted)] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${source.percentage}%` }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: source.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Three Column Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Top Pages */}
          <div className="surface-card p-6">
            <h3 className="font-semibold mb-4">Top Pages</h3>
            <div className="space-y-3">
              {topPages.map((page, index) => (
                <div key={page.path} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--surface-muted)] flex items-center justify-center text-xs font-medium">
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{page.title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{page.path}</p>
                  </div>
                  <span className="text-sm font-medium">{page.views.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Device Breakdown */}
          <div className="surface-card p-6">
            <h3 className="font-semibold mb-4">Devices</h3>
            <div className="space-y-4">
              {deviceStats.map((device) => (
                <div key={device.device} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${device.color}20` }}
                  >
                    <device.icon className="w-5 h-5" style={{ color: device.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{device.device}</span>
                      <span className="text-sm text-[var(--text-muted)]">{device.percentage}%</span>
                    </div>
                    <div className="h-2 bg-[var(--surface-muted)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${device.percentage}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: device.color }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Countries */}
          <div className="surface-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-[var(--brand-primary)]" />
              <h3 className="font-semibold">Top Countries</h3>
            </div>
            <div className="space-y-3">
              {topCountries.map((country) => (
                <div key={country.country} className="flex items-center gap-3">
                  <span className="text-xl">{country.flag}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{country.country}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{country.visits.toLocaleString()}</p>
                    <p className="text-xs text-[var(--text-muted)]">{country.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="surface-card p-6 text-center">
          <h3 className="font-semibold mb-2">Want more detailed analytics?</h3>
          <p className="text-[var(--text-muted)] mb-4">
            Connect Google Analytics or other providers for comprehensive insights.
          </p>
          <button className="btn btn-primary btn-md">
            Connect Analytics
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </AdminShell>
  );
}
