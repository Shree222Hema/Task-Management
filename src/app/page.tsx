"use client";

import { motion } from "framer-motion";
import { CheckSquare, ArrowRight, Zap, Shield, Users, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LandingPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom border-b" />
        <div className="absolute inset-y-0 right-0 w-[500px] bg-primary/5 blur-[120px] rounded-full -mr-64 translate-y-24" />
        <div className="absolute inset-y-0 left-0 w-[500px] bg-indigo-500/5 blur-[120px] rounded-full -ml-64 -translate-y-24" />

        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border bg-background/50 backdrop-blur-sm px-4 py-1.5 mb-8 text-sm font-medium transition-all hover:bg-background/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-muted-foreground">New: Advanced Kanban Boards now live</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70"
          >
            Manage tasks with <br className="hidden md:block" />
            <span className="text-primary italic">Hemashree</span> precision.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            The premium task management system designed for speed, collaboration, and
            clarity. Streamline your workflow and hit every deadline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="h-12 px-8 text-base font-semibold group" asChild>
              <Link href="/dashboard">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base font-semibold">
              Live Demo
            </Button>
          </motion.div>

          {/* Floating UI Mockup Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="mt-20 relative mx-auto max-w-5xl rounded-2xl border bg-card/50 backdrop-blur-sm p-4 shadow-2xl"
          >
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-muted/30 border flex items-center justify-center">
              <div className="flex flex-col items-center gap-4 text-muted-foreground/40">
                <LayoutDashboardIcon className="h-16 w-16 opacity-20" />
                <p className="font-medium tracking-widest uppercase text-xs">Preview coming soon</p>
              </div>
            </div>
            {/* Glossy overlay elements */}
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-indigo-500/20 blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-24 bg-muted/30 border-y">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Built for high-performance teams</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Everything you need to move faster and stay organized, all in one place.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <FeatureCard
              icon={<Zap className="h-6 w-6 text-primary" />}
              title="Real-time Sync"
              description="Changes are synced instantly across all devices. No more refreshing."
              variants={item}
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6 text-primary" />}
              title="Enterprise Security"
              description="Your data is protected with industry-leading encryption and protocols."
              variants={item}
            />
            <FeatureCard
              icon={<Users className="h-6 w-6 text-primary" />}
              title="Collaboration"
              description="Invite team members, assign tasks, and communicate in real-time."
              variants={item}
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, variants }: any) {
  return (
    <motion.div
      variants={variants}
      className="p-8 rounded-2xl border bg-card hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20 group"
    >
      <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center mb-6 border border-primary/10 transition-colors group-hover:bg-primary/10">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}

function LayoutDashboardIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  );
}
