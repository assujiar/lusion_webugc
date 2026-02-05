"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Auth implementation pending - using simulated login
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Redirect to admin dashboard
      router.push("/admin");
    } catch {
      setError("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Branding & Visual */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative bg-gradient-to-br from-[#0b1220] via-[#0f1a2d] to-[#162238] overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 70, 0, 0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 70, 0, 0.03) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff4600]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#ff9f1c]/15 rounded-full blur-[100px]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20">
          {/* Logo */}
          <div className="mb-12">
            <Link href="/" className="inline-flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ff4600] to-[#ff9f1c] flex items-center justify-center shadow-lg shadow-[#ff4600]/25">
                <span className="text-white font-bold text-2xl">UG</span>
              </div>
              <div>
                <span className="font-display font-bold text-2xl text-white">Cargo</span>
                <span className="block text-sm text-gray-400">Admin Portal</span>
              </div>
            </Link>
          </div>

          {/* Title */}
          <h1 className="text-4xl xl:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Welcome to
            <span className="block bg-gradient-to-r from-[#ff4600] to-[#ff9f1c] bg-clip-text text-transparent">
              Admin Dashboard
            </span>
          </h1>

          <p className="text-lg text-gray-400 max-w-md mb-12 leading-relaxed">
            Manage your logistics operations, track leads, and monitor business performance from one
            centralized dashboard.
          </p>

          {/* Features list */}
          <div className="space-y-4">
            {[
              "Real-time lead management",
              "Route & shipment tracking",
              "Analytics & reporting",
              "Content management system",
            ].map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#ff4600] to-[#ff9f1c]" />
                <span className="text-gray-300">{feature}</span>
              </motion.div>
            ))}
          </div>

          {/* Bottom decoration */}
          <div className="absolute bottom-8 left-12 xl:left-20 right-12 xl:right-20">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <Shield className="w-4 h-4" />
              <span>Secure enterprise-grade authentication</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-[var(--bg)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff4600] to-[#ff9f1c] flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">UG</span>
              </div>
              <div className="text-left">
                <span className="font-display font-bold text-xl">Cargo</span>
                <span className="block text-xs text-[var(--text-muted)]">Admin Portal</span>
              </div>
            </Link>
          </div>

          {/* Form header */}
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)] mb-2">
              Sign in
            </h2>
            <p className="text-[var(--text-muted)]">
              Enter your credentials to access the dashboard
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">{error}</span>
              </motion.div>
            )}

            {/* Email field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-[var(--text)]">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[var(--surface-muted)] flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[var(--text-muted)]" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-14 pl-16 pr-4 rounded-xl border border-[var(--border-default)] bg-[var(--input-bg)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[#ff4600] focus:ring-2 focus:ring-[#ff4600]/20 focus:outline-none transition-all"
                  placeholder="admin@ugcargo.co.id"
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-[var(--text)]">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[var(--surface-muted)] flex items-center justify-center">
                  <Lock className="w-5 h-5 text-[var(--text-muted)]" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-14 pl-16 pr-14 rounded-xl border border-[var(--border-default)] bg-[var(--input-bg)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[#ff4600] focus:ring-2 focus:ring-[#ff4600]/20 focus:outline-none transition-all"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg hover:bg-[var(--surface-muted)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[var(--border-default)] text-[#ff4600] focus:ring-[#ff4600]/20"
                />
                <span className="text-sm text-[var(--text-muted)]">Remember me</span>
              </label>
              <a
                href="mailto:tech@ugcargo.co.id"
                className="text-sm text-[#ff4600] hover:text-[#dc2f02] font-medium transition-colors"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full h-14 rounded-xl font-semibold text-white flex items-center justify-center gap-3 transition-all duration-200",
                "bg-gradient-to-r from-[#ff4600] to-[#ff6b33] hover:from-[#dc2f02] hover:to-[#ff4600]",
                "shadow-lg shadow-[#ff4600]/25 hover:shadow-xl hover:shadow-[#ff4600]/30",
                "focus:outline-none focus:ring-2 focus:ring-[#ff4600]/50 focus:ring-offset-2",
                isLoading && "opacity-70 cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="mt-8 pt-8 border-t border-[var(--border-default)]">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              <span>Back to main site</span>
            </Link>
          </div>

          {/* Help text */}
          <p className="text-center text-xs text-[var(--text-muted)] mt-6">
            Need help?{" "}
            <a href="mailto:tech@ugcargo.co.id" className="text-[#ff4600] hover:underline">
              Contact IT Support
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
