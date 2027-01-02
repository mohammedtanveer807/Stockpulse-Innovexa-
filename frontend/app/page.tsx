"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Boxes,
  ArrowRight,
  ReceiptText,
  Warehouse,
  BarChart3,
  BellRing,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Users,
} from "lucide-react";
import { WarehouseHero3D } from "@/components/landing/WarehouseHero3D";
import { DemoVideoPlayer } from "@/components/landing/DemoVideoPlayer";
import { PromoBillboard } from "@/components/landing/PromoBillboard";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { TeamSection } from "@/components/team/TeamSection";

const FEATURES = [
  {
    icon: Warehouse,
    title: "Real-Time Stock Tracking",
    desc: "Monitor every product, SKU, and shelf balance with automatic stock-in, stock-out, and adjustment logs.",
    accent: "from-blue-500 to-indigo-600",
  },
  {
    icon: ReceiptText,
    title: "Lightning-Fast GST Billing",
    desc: "Create professional invoices in seconds with barcode search, discounts, flexible GST rates, and instant print.",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    icon: BellRing,
    title: "Smart Low-Stock Alerts",
    desc: "Never miss a sale. Automatic reorder recommendations trigger the moment items dip below minimum thresholds.",
    accent: "from-amber-500 to-orange-500",
  },
  {
    icon: BarChart3,
    title: "Profit & Sales Analytics",
    desc: "Understand revenue trends, best-selling products, category margins, and GST summaries at a glance.",
    accent: "from-violet-500 to-purple-600",
  },
  {
    icon: Users,
    title: "Customers & Suppliers",
    desc: "Maintain complete purchase histories, outstanding balances, and supplier order tracking in one place.",
    accent: "from-cyan-500 to-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Security",
    desc: "Keep sensitive business controls protected with dedicated Admin and Staff access permissions.",
    accent: "from-slate-700 to-navy-900",
  },
];

const STATS = [
  { label: "Faster Checkout", value: "3.2x" },
  { label: "Stock Accuracy", value: "99.8%" },
  { label: "GST Ready", value: "100%" },
  { label: "Active Businesses", value: "2,400+" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f4f7fc] text-slate-900 overflow-x-hidden">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 glass-panel border-b border-white/60">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-glow-blue">
              <Boxes className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Stock<span className="text-blue-600">Pulse</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#demo-video" className="hover:text-blue-600 transition">Demo Video</a>
            <a href="#features" className="hover:text-blue-600 transition">Features</a>
            <a href="#benefits" className="hover:text-blue-600 transition">Why StockPulse</a>
            <a href="#preview" className="hover:text-blue-600 transition">Overview</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-blue-600 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-glow-blue hover:opacity-95 transition"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative grid-bg pt-12 pb-20 lg:pt-16 lg:pb-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-blue-100 shadow-sm text-xs font-semibold text-blue-700">
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              Next-Generation Retail & Wholesale Control
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.08]">
              Manage Your Business.{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Smarter.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              One powerful platform to manage inventory, billing, sales and business growth.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-[0_18px_38px_-12px_rgba(37,99,235,0.65)] hover:translate-y-[-2px] transition"
              >
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white/90 border border-slate-200 text-slate-800 font-semibold shadow-sm hover:border-blue-300 hover:text-blue-700 transition"
              >
                Sign In to Workspace
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Instant GST invoices
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Automatic stock alerts
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Exportable reports
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-6"
            id="preview"
          >
            <WarehouseHero3D />
          </motion.div>
        </div>

        {/* Stats Strip */}
        <div className="max-w-7xl mx-auto px-5 lg:px-8 mt-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <TiltCard3D
                key={s.label}
                maxTilt={6}
                className="glass-panel rounded-2xl p-5 text-center shadow-card-3d"
              >
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{s.value}</p>
                <p className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wider">
                  {s.label}
                </p>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Full-Width Promotional Billboard */}
      <PromoBillboard />

      {/* Interactive Demo Video Walkthrough for New Users */}
      <DemoVideoPlayer />

      {/* Features Grid */}
      <section id="features" className="py-20 lg:py-24 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
            Built for Growing Businesses
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Everything you need to run your store effortlessly
          </h2>
          <p className="text-slate-600 mt-3">
            From your first sale to multi-category retail growth, keep stock, billing, and insights tightly synchronized.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <TiltCard3D
                key={f.title}
                maxTilt={7}
                className="bg-white rounded-3xl p-7 border border-slate-100 shadow-card-3d"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.accent} text-white flex items-center justify-center shadow-md mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </TiltCard3D>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section id="benefits" className="max-w-7xl mx-auto px-5 lg:px-8 pb-20">
        <div className="rounded-[32px] bg-navy-900 text-white p-10 lg:p-16 relative overflow-hidden shadow-2xl">
          <div className="hero-orb absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-70 pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Ready to transform how you manage inventory and sales?
              </h2>
              <p className="text-slate-300 mt-3 text-base sm:text-lg">
                Launch your digital store workspace today with instant billing, smart alerts, and clear profit visibility.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-glow-blue transition"
              >
                Start Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/15 transition"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section (INNOVEXA) */}
      <TeamSection />

      {/* Footer — Clean commercial branding only */}
      <footer className="border-t border-slate-200/80 bg-white/70">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-800">
            <Boxes className="w-4 h-4 text-blue-600" />
            StockPulse Business Suite
          </div>
          <p>© {new Date().getFullYear()} StockPulse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
