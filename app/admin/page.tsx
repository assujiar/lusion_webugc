"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText,
  Map,
  Image,
  TrendingUp,
  Users,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  type LucideIcon,
} from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";

// Stat card component
function StatCard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  changeType: "increase" | "decrease";
  icon: LucideIcon;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="surface-card p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--text-muted)]">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          <div
            className={cn(
              "flex items-center gap-1 mt-2 text-sm",
              changeType === "increase" ? "text-green-500" : "text-red-500"
            )}
          >
            {changeType === "increase" ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : (
              <ArrowDownRight className="w-4 h-4" />
            )}
            <span>{change}</span>
            <span className="text-[var(--text-muted)]">vs last month</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[var(--brand-primary)]/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-[var(--brand-primary)]" />
        </div>
      </div>
    </motion.div>
  );
}

// Quick action card
function QuickActionCard({
  title,
  description,
  icon: Icon,
  href,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}) {
  return (
    <Link href={href}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02, y: -2 }}
        className="surface-card p-6 group cursor-pointer block h-full"
      >
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-semibold mb-1 group-hover:text-[var(--brand-primary)] transition-colors">
          {title}
        </h3>
        <p className="text-sm text-[var(--text-muted)]">{description}</p>
      </motion.div>
    </Link>
  );
}

// Recent activity item
function ActivityItem({
  action,
  item,
  time,
  type,
}: {
  action: string;
  item: string;
  time: string;
  type: "create" | "update" | "delete";
}) {
  const typeColors = {
    create: "bg-green-500",
    update: "bg-blue-500",
    delete: "bg-red-500",
  };

  return (
    <div className="flex items-center gap-3 py-3 border-b border-[var(--border-default)] last:border-0">
      <div className={cn("w-2 h-2 rounded-full", typeColors[type])} />
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-medium">{action}</span>{" "}
          <span className="text-[var(--text-muted)]">{item}</span>
        </p>
      </div>
      <span className="text-xs text-[var(--text-muted)] flex-shrink-0">{time}</span>
    </div>
  );
}

export default function AdminDashboardPage() {
  // Mock user for demo
  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  // Mock stats
  const stats = [
    {
      title: "Total Leads",
      value: "128",
      change: "+12.5%",
      changeType: "increase" as const,
      icon: Users,
    },
    {
      title: "Published Articles",
      value: "24",
      change: "+8.3%",
      changeType: "increase" as const,
      icon: FileText,
    },
    {
      title: "Active Routes",
      value: "156",
      change: "+2.1%",
      changeType: "increase" as const,
      icon: Map,
    },
    {
      title: "Media Files",
      value: "89",
      change: "-3.2%",
      changeType: "decrease" as const,
      icon: Image,
    },
  ];

  // Mock quick actions
  const quickActions = [
    {
      title: "New Article",
      description: "Create a new blog post or guide",
      icon: FileText,
      href: "/admin/posts/new",
    },
    {
      title: "Add Route",
      description: "Add a new shipping route",
      icon: Map,
      href: "/admin/routes/new",
    },
    {
      title: "Upload Media",
      description: "Upload images and files",
      icon: Image,
      href: "/admin/media",
    },
    {
      title: "View Analytics",
      description: "Check website performance",
      icon: TrendingUp,
      href: "/admin/analytics",
    },
  ];

  // Mock recent activity
  const recentActivity = [
    {
      action: "Created",
      item: '"Guide to Heavy Equipment Transport"',
      time: "2h ago",
      type: "create" as const,
    },
    {
      action: "Updated",
      item: "Jakarta to Singapore route",
      time: "5h ago",
      type: "update" as const,
    },
    {
      action: "Published",
      item: '"B3/Hazmat Shipping Requirements"',
      time: "1d ago",
      type: "create" as const,
    },
    {
      action: "Deleted",
      item: "Draft article",
      time: "2d ago",
      type: "delete" as const,
    },
    {
      action: "Updated",
      item: "Media library organization",
      time: "3d ago",
      type: "update" as const,
    },
  ];

  return (
    <AdminShell user={user}>
      <div className="space-y-8">
        {/* Page header */}
        <div>
          <h1 className="font-display text-2xl font-bold">Dashboard</h1>
          <p className="text-[var(--text-muted)] mt-1">
            Welcome back! Here&apos;s what&apos;s happening with your site.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Two column layout */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Quick actions */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {quickActions.map((action, index) => (
                <QuickActionCard key={index} {...action} />
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div>
            <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[var(--brand-primary)]" />
              Recent Activity
            </h2>
            <div className="surface-card p-4">
              {recentActivity.map((activity, index) => (
                <ActivityItem key={index} {...activity} />
              ))}
            </div>
          </div>
        </div>

        {/* Pending actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold flex items-center gap-2">
              <Package className="w-5 h-5 text-[var(--brand-accent)]" />
              Pending Quote Requests
            </h2>
            <Link
              href="/admin/leads"
              className="text-sm text-[var(--brand-primary)] hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="text-center py-8 text-[var(--text-muted)]">
            <p>No pending quote requests at this time.</p>
            <p className="text-sm mt-1">New requests will appear here.</p>
          </div>
        </motion.div>
      </div>
    </AdminShell>
  );
}
