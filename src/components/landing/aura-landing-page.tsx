"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import {
  Bell,
  Bot,
  CheckCircle2,
  Copy,
  Home,
  Languages,
  LineChart,
  PieChart,
  Share2,
  Sparkles,
  Table2,
  UserCircle,
  WalletCards,
} from "lucide-react";

const dashboardPreview =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDz24hDdD475ARoQ9II1kyHMZg0vRNmqzQPxbi5jLDhlzF3Pu7qJcM0jVzjSps8fA3MBKD96VOWKw6YWTE0Yp0JlIWi5HT5WbZ01WK2skckG1iUwUQ8N3YlzOgww26vQjpdt4XkpHFv0m6RsH0ZoI29YW-_4ARu-bteIXrhN8bnmxpCLtbEKtwK4D2xp091V66cjHulJQJQTuXRT8Evo_mVpu-Y1cg4S874v60A3a8h3y0zAAYOngMKj33XEppR-KqkkM8CqP43GEs";

const collaborationPreview =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDie9kzG6sUo66cCTzQluzVEBrVJJ1rh6FZOlrbfpABfIPY58RFv8hSv1EVU4OIFn6l4Xmlkt3JZDMw-mRgPt92ZjzWq1RQX6dLB-T-qxu7moZrGw0ibPGsHgLuNi2tw8qf1L9-Kr8TQaoy3uZbw5hgcNp34oVOOzmGWfwbojsip5O9zjEvNOhxBZZls0c7EaO7yaDsW7W809PtH7jaAt2jk3c_rxzn7-TxH70odf7XTn89hqvNOwTgT1L1uOe7sWjHn3VUvFHNhBU";

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  transition: { duration: 0.65 },
} as const;

function IconBubble({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  return (
    <div className={`mb-6 flex size-14 items-center justify-center rounded-xl ${className}`}>
      {children}
    </div>
  );
}

export function AuraLandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const context = gsap.context(() => {
      gsap.from(".aura-nav", {
        y: -18,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".hero-kicker, .hero-title, .hero-copy, .hero-actions", {
        y: 34,
        opacity: 0,
        stagger: 0.1,
        duration: 0.85,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.to(previewRef.current, {
        y: -10,
        duration: 3.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, rootRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#faf6f0] font-sans text-[#2e3230] antialiased selection:bg-[#78a886] selection:text-[#d8f0de]"
    >
      <header className="aura-nav fixed top-0 z-50 w-full bg-[#faf6f0]/80 shadow-sm backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Sparkles className="size-8 text-[#4a7c59]" fill="currentColor" />
            <span className="font-serif text-2xl font-bold tracking-tight text-[#4a7c59]">
              AuraSheet
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-base font-semibold text-[#4a4e4a] md:flex">
            <Link className="transition duration-200 hover:scale-105 hover:text-[#4a7c59] active:scale-95" href="/project-hub">
              Projects
            </Link>
            <Link className="transition duration-200 hover:scale-105 hover:text-[#4a7c59] active:scale-95" href="/formula-lab">
              Formula Lab
            </Link>
            <Link className="transition duration-200 hover:scale-105 hover:text-[#4a7c59] active:scale-95" href="/operations">
              Collaboration
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 text-[#4a4e4a] md:flex">
              {[
                { icon: Bell, href: "/operations", label: "Notifications" },
                { icon: Languages, href: "/formula-lab", label: "Translate" },
                { icon: UserCircle, href: "/project-hub", label: "Account" },
              ].map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="group rounded-full p-2 transition-colors hover:bg-[#f0ece4]"
                  aria-label={label}
                >
                  <Icon className="size-5 transition-colors group-hover:text-[#4a7c59]" />
                </Link>
              ))}
            </div>
            <Link
              href="/excel"
              className="rounded-full bg-[#4a7c59] px-6 py-2.5 font-bold text-white shadow-[0_4px_20px_rgba(46,50,48,0.06)] transition-all hover:-translate-y-0.5 hover:bg-[#4a7c59]/90 hover:shadow-md"
            >
              Upgrade
            </Link>
          </div>
        </div>
      </header>

      <main className="grow pb-32 pt-24">
        <section className="relative overflow-hidden pb-32 pt-20">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-[#c8e8d0]/30 via-[#faf6f0] to-[#faf6f0]" />
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <div className="hero-kicker mb-8 inline-flex items-center gap-2 rounded-full border border-[#c4c8bc]/30 bg-[#eae6de] px-4 py-2 text-sm font-semibold text-[#4a4e4a] shadow-[0_4px_20px_rgba(46,50,48,0.06)]">
              <Sparkles className="size-4 text-[#4a7c59]" fill="currentColor" />
              <span>AI Assistant Ready for Bharat</span>
            </div>

            <h1 className="hero-title mx-auto mb-6 max-w-4xl font-serif text-5xl font-bold leading-tight text-[#2e3230] md:text-7xl">
              Spreadsheets,{" "}
              <span className="relative italic text-[#4a7c59]">
                Reimagined
                <span className="absolute bottom-1 left-0 -z-10 h-3 w-full rounded-sm bg-[#f8e0a8]/50" />
              </span>{" "}
              by AI
            </h1>

            <p className="hero-copy mx-auto mb-12 max-w-2xl text-xl leading-relaxed text-[#4a4e4a] md:text-2xl">
              Simplifying complex data for Indian offices. Turn plain English
              into powerful formulas, track GST effortlessly, and collaborate in
              real-time.
            </p>

            <div className="hero-actions mb-20 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/workspace"
                className="w-full rounded-xl bg-[#4a7c59] px-8 py-4 text-lg font-bold text-white shadow-[0_4px_20px_rgba(46,50,48,0.06)] transition-all hover:-translate-y-1 hover:bg-[#4a7c59]/90 hover:shadow-md sm:w-auto"
              >
                Get Started for Free
              </Link>
              <Link
                href="/formula-lab"
                className="w-full rounded-xl border-2 border-[#8ecf9e] bg-[#faf6f0] px-8 py-4 text-lg font-bold text-[#4a7c59] transition-all hover:bg-[#f5f1ea] sm:w-auto"
              >
                Watch Demo
              </Link>
            </div>

            <motion.div
              ref={previewRef}
              initial={{ opacity: 0, y: 42, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="group relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#c4c8bc]/20 bg-[#faf6f0] shadow-2xl"
            >
              <div className="absolute inset-0 z-10 bg-linear-to-t from-[#dbd7cf]/20 to-transparent" />
              <div className="flex h-10 items-center gap-2 border-b border-[#c4c8bc]/20 bg-[#eae6de] px-4">
                <div className="size-3 rounded-full bg-[#b83230]/50" />
                <div className="size-3 rounded-full bg-[#705c30]/50" />
                <div className="size-3 rounded-full bg-[#4a7c59]/50" />
                <div className="mx-auto flex h-6 w-1/3 items-center justify-center rounded-md border border-[#c4c8bc]/30 bg-[#faf6f0] text-xs text-[#4a4e4a]/50">
                  aurasheet.in/workspace
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="AuraSheet Dashboard Preview"
                className="h-auto w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.02]"
                src={dashboardPreview}
              />
            </motion.div>
          </div>
        </section>

        <section id="projects" className="relative bg-[#f5f1ea] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div {...reveal} className="mb-16 text-center">
              <h2 className="mb-4 font-serif text-4xl font-bold text-[#2e3230]">
                Powerful yet Approachable
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-[#4a4e4a]">
                Everything you need to manage your business data, built with
                warmth and intuition.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  icon: Bot,
                  title: "Plain English Formulas",
                  body: "Stop wrestling with syntax. Describe what you want to calculate in everyday language, and our AI generates the perfect formula instantly.",
                  bubble: "bg-[#78a886] text-[#d8f0de]",
                },
                {
                  icon: WalletCards,
                  title: "Localized for Bharat",
                  body: "Native support for ₹ formatting, Indian number systems (Lakhs/Crores), and pre-built templates for local compliance and reporting.",
                  bubble: "bg-[#c4a66a] text-[#554020]",
                },
                {
                  icon: LineChart,
                  title: "Smart Data Insights",
                  body: "Automatically detect trends, anomalies, and summaries from your raw data. Get visual charts and actionable reports with a single click.",
                  bubble: "bg-[#f0e8db] text-[#5e5548]",
                },
              ].map(({ icon: Icon, title, body, bubble }, index) => (
                <motion.div
                  key={title}
                  {...reveal}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="flex h-full flex-col rounded-2xl border border-[#c4c8bc]/20 bg-[#faf6f0] p-8 shadow-[0_4px_20px_rgba(46,50,48,0.06)]"
                >
                  <IconBubble className={bubble}>
                    <Icon className="size-7" />
                  </IconBubble>
                  <h3 className="mb-3 font-serif text-2xl font-bold text-[#2e3230]">
                    {title}
                  </h3>
                  <p className="grow leading-relaxed text-[#4a4e4a]">{body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="formula-lab" className="bg-[#faf6f0] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col items-center gap-16 lg:flex-row">
              <motion.div {...reveal} className="w-full lg:w-1/2">
                <h2 className="mb-6 font-serif text-4xl font-bold text-[#2e3230]">
                  The Formula Lab
                </h2>
                <p className="mb-8 text-xl leading-relaxed text-[#4a4e4a]">
                  Experience the magic of AI-assisted data manipulation. Just
                  type what you need.
                </p>

                <div className="mb-8 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0] p-6 shadow-[0_4px_20px_rgba(46,50,48,0.06)]">
                  <div className="mb-4 flex items-center gap-3 border-b border-[#c4c8bc]/20 pb-4">
                    <Bot className="size-5 text-[#4a7c59]" />
                    <span className="font-bold text-[#2e3230]">Ask AI</span>
                  </div>
                  <div className="relative overflow-hidden rounded-lg bg-[#f5f1ea] p-4 text-[#4a4e4a]">
                    <span className="inline-block animate-pulse border-r-2 border-[#4a7c59] pr-1">
                      Calculate total GST for Q3 excluding interstate sales
                    </span>
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.015 }}
                  className="rounded-xl border border-[#8ecf9e]/30 bg-[#78a886]/20 p-6"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#4a7c59]">
                      Generated Formula
                    </span>
                    <Link
                      href="/formula-lab"
                      className="flex items-center gap-1 text-sm text-[#4a7c59] transition-colors hover:text-[#2a6038]"
                    >
                      <Copy className="size-4" />
                      Copy
                    </Link>
                  </div>
                  <code className="block break-all font-mono text-lg text-[#2a6038]">
                    =SUMIFS(Sales[GST_Amount], Sales[Quarter], "Q3",
                    Sales[Type], "&lt;&gt;Interstate")
                  </code>
                </motion.div>
              </motion.div>

              <motion.div {...reveal} className="w-full lg:w-1/2">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="Data Analysis Collaboration"
                    className="h-auto w-full object-cover"
                    src={collaborationPreview}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section
          id="collaboration"
          className="border-y border-[#c4c8bc]/20 bg-[#eae6de] py-20"
        >
          <motion.div {...reveal} className="mx-auto max-w-4xl px-6 text-center">
            <CheckCircle2 className="mx-auto mb-4 size-12 text-[#705c30]" />
            <h2 className="mb-6 font-serif text-3xl font-bold text-[#2e3230]">
              Built for Indian Workflows
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-[#4a4e4a]">
              From automated GST tracking templates to seamless invoicing
              integration, AuraSheet is designed to fit naturally into local
              office operations, ensuring compliance without the headache.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["GST Ready", "Tally Export", "UPI Reconciliation"].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-[#c4c8bc]/30 bg-[#faf6f0] px-4 py-2 text-sm font-semibold text-[#2e3230] shadow-sm"
                >
                  <CheckCircle2 className="size-4 text-[#4a7c59]" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="bg-[#faf6f0] px-6 py-32 text-center">
          <motion.div {...reveal} className="mx-auto max-w-3xl">
            <h2 className="mb-8 font-serif text-4xl font-bold text-[#2e3230] md:text-5xl">
              Ready to simplify your data?
            </h2>
            <p className="mb-12 text-xl text-[#4a4e4a]">
              Join thousands of businesses bringing clarity to their numbers with
              organic, AI-driven spreadsheets.
            </p>
            <Link
              href="/excel"
              className="inline-flex rounded-2xl bg-[#4a7c59] px-10 py-5 text-xl font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-[#4a7c59]/90 hover:shadow-xl"
            >
              Start Your Free Trial
            </Link>
            <p className="mt-6 text-sm font-semibold text-[#4a4e4a]/70">
              No credit card required. Setup in minutes.
            </p>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-[#c4c8bc]/20 bg-[#f5f1ea] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 lg:flex-row lg:px-8">
          <div className="flex items-center gap-2 text-[#4a4e4a]">
            <Sparkles className="size-5 text-[#4a7c59]" fill="currentColor" />
            <span className="font-serif font-bold">AuraSheet</span>
            <span className="ml-4 text-sm opacity-70">
              © 2024 Project Aura. All rights reserved.
            </span>
          </div>
          <div className="flex gap-6 text-sm font-semibold text-[#4a4e4a]">
            <Link className="transition-colors hover:text-[#4a7c59]" href="/landing">
              Privacy
            </Link>
            <Link className="transition-colors hover:text-[#4a7c59]" href="/landing">
              Terms
            </Link>
            <Link className="transition-colors hover:text-[#4a7c59]" href="/operations">
              Support
            </Link>
          </div>
        </div>
      </footer>

      <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-xl border-t border-[#c4c8bc]/10 bg-[#faf6f0]/90 px-4 pb-4 pt-4 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] backdrop-blur-xl lg:hidden">
        {[
          { label: "Home", icon: Home, active: true, href: "/" },
          { label: "Grid", icon: Table2, active: false, href: "/workspace" },
          { label: "AI Build", icon: Bot, active: false, href: "/formula-lab" },
          { label: "Share", icon: Share2, active: false, href: "/operations" },
        ].map(({ label, icon: Icon, active, href }) => (
          <Link
            key={label}
            className={
              active
                ? "flex flex-col items-center justify-center rounded-full bg-[#78a886] px-6 py-2 text-[#d8f0de] transition-transform duration-150 active:scale-90"
                : "flex flex-col items-center justify-center rounded-lg px-4 py-2 text-[#4a4e4a] transition-all hover:bg-[#e4e0d8]/50"
            }
            href={href}
          >
            <Icon className="mb-1 size-5" />
            <span className={active ? "text-xs font-bold" : "text-xs"}>{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
