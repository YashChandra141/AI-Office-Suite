"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Bot,
  CheckCircle,
  FolderOpen,
  Grid3X3,
  Languages,
  Lock,
  Mic,
  Plus,
  Search,
  Settings,
  Share2,
  Sparkles,
  Table2,
  TrendingUp,
  UserCircle,
  WandSparkles,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const terra = {
  background: "#faf6f0",
  surface: "#faf6f0",
  surfaceLow: "#f5f1ea",
  surfaceContainer: "#f0ece4",
  surfaceHigh: "#eae6de",
  surfaceHighest: "#e4e0d8",
  primary: "#4a7c59",
  primaryContainer: "#78a886",
  primaryFixed: "#c8e8d0",
  secondaryContainer: "#f0e8db",
  tertiary: "#705c30",
  tertiaryContainer: "#c4a66a",
  error: "#b83230",
  errorContainer: "#ffdad8",
  outline: "#74796e",
  outlineVariant: "#c4c8bc",
  text: "#2e3230",
  muted: "#4a4e4a",
  inverse: "#2e3230",
  inverseText: "#f5f0e8",
};

const pageEnter = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45 },
} as const;

type ActiveArea = "workspace" | "sheets" | "ai";

function AppIcon({ children, large = false }: { children: React.ReactNode; large?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl bg-[#4a7c59] text-white shadow-sm",
        large ? "size-10" : "size-8",
      )}
    >
      {children}
    </div>
  );
}

function SideNav({ active }: { active: ActiveArea }) {
  const items = [
    { id: "workspace", label: "Workspace", icon: Grid3X3, href: "/workspace" },
    { id: "sheets", label: "My Sheets", icon: FolderOpen, href: "/project-hub" },
    { id: "ai", label: "AI Builder", icon: Sparkles, href: "/formula-lab" },
  ] as const;

  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col gap-1 border-r border-[#c4c8bc]/30 bg-[#f5f1ea] p-4 lg:flex">
      <div className="mb-8 flex items-center gap-3 px-2 pt-2">
        <AppIcon>
          <Table2 className="size-5" />
        </AppIcon>
        <div>
          <h1 className="font-serif text-lg font-semibold tracking-tight text-[#4a7c59]">
            Project Aura
          </h1>
          <p className="text-xs font-bold tracking-wider text-[#74796e]">
            AI Assistant Ready
          </p>
        </div>
      </div>

      <Link
        href="/excel"
        className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#4a7c59] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4a7c59]/90"
      >
        <Plus className="size-4" />
        New Spreadsheet
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {items.map(({ id, label, icon: Icon, href }) => {
          const isActive = active === id;
          return (
            <Link
              key={id}
              href={href}
              className={cn(
                "flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-semibold transition-all",
                isActive
                  ? "translate-x-1 bg-[#c8e8d0] text-[#4a7c59] shadow-sm"
                  : "text-[#4a4e4a] hover:bg-[#eae6de] hover:text-[#4a7c59]",
              )}
            >
              <Icon className="size-5" fill={isActive ? "currentColor" : "none"} />
              {label}
            </Link>
          );
        })}
        <Link
          href="/project-hub"
          className="mt-auto flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-semibold text-[#4a4e4a] transition-all hover:bg-[#eae6de] hover:text-[#4a7c59]"
        >
          <Settings className="size-5" />
          Settings
        </Link>
      </nav>
    </aside>
  );
}

function TopBar({ active = "Formula Lab" }: { active?: string }) {
  return (
    <header className="relative z-30 bg-[#faf6f0]/85 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3 lg:hidden">
          <AppIcon>
            <Table2 className="size-5" />
          </AppIcon>
          <span className="font-serif text-xl font-bold tracking-tight text-[#4a7c59]">
            AuraSheet
          </span>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/project-hub"
            className={cn(
              "text-sm transition hover:scale-105 hover:text-[#4a7c59]",
              active === "Projects"
                ? "border-b-2 border-[#4a7c59] pb-1 text-[#4a7c59]"
                : "text-[#4a4e4a]",
            )}
          >
            Projects
          </Link>
          <Link
            href="/formula-lab"
            className={cn(
              "text-sm transition hover:scale-105 hover:text-[#4a7c59]",
              active === "Formula Lab"
                ? "border-b-2 border-[#4a7c59] pb-1 text-[#4a7c59]"
                : "text-[#4a4e4a]",
            )}
          >
            Formula Lab
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/excel"
            className="hidden rounded-full border border-[#c4c8bc] bg-[#f0ece4] px-4 py-2 text-sm font-semibold text-[#4a7c59] transition hover:scale-105 hover:bg-[#e4e0d8] sm:block"
          >
            Upgrade
          </Link>
          <div className="flex items-center gap-2 text-[#4a4e4a]">
            {[
              { icon: Bell, href: "/operations", label: "Notifications" },
              { icon: Languages, href: "/formula-lab", label: "Translate" },
              { icon: UserCircle, href: "/project-hub", label: "Account" },
            ].map(({ icon: Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                className="rounded-full p-1.5 transition hover:scale-105 hover:bg-[#eae6de] hover:text-[#4a7c59]"
                aria-label={label}
              >
                <Icon className="size-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileBottomNav({ active }: { active: ActiveArea }) {
  const items = [
    { id: "workspace", label: "Home", icon: Grid3X3, href: "/workspace" },
    { id: "sheets", label: "Grid", icon: Table2, href: "/excel" },
    { id: "ai", label: "AI Build", icon: Bot, href: "/formula-lab" },
    { id: "share", label: "Share", icon: Share2, href: "/project-hub" },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-2xl border-t border-[#c4c8bc]/20 bg-[#faf6f0]/90 px-4 pb-4 pt-4 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] backdrop-blur-xl lg:hidden">
      {items.map(({ id, label, icon: Icon, href }) => {
        const isActive = active === id;
        return (
          <Link
            key={id}
            href={href}
            className={cn(
              "flex flex-col items-center justify-center rounded-xl p-2 text-xs font-semibold transition-colors",
              isActive
                ? "scale-95 rounded-full bg-[#c8e8d0] px-6 py-2 text-[#2a6038] shadow-sm"
                : "text-[#4a4e4a] hover:bg-[#e4e0d8]/50",
            )}
          >
            <Icon className="mb-1 size-5" fill={isActive ? "currentColor" : "none"} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function Shell({
  active,
  topActive,
  children,
}: {
  active: ActiveArea;
  topActive?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#faf6f0] font-sans text-[#2e3230]">
      <SideNav active={active} />
      <div className="relative flex h-screen flex-1 flex-col overflow-hidden">
        <TopBar active={topActive} />
        {children}
        <MobileBottomNav active={active} />
      </div>
    </div>
  );
}

export function FormulaLabPage() {
  const [prompt, setPrompt] = useState(
    "Calculate the total commission. If the sales team is 'Enterprise' and revenue is over ₹50,000, apply a 12% rate. Otherwise, apply a 5% rate. Ignore canceled orders.",
  );
  const [formula, setFormula] = useState(
    '=IF(AND(B2="Enterprise", C2>50000), C2*0.12, C2*0.05)',
  );
  const [status, setStatus] = useState("Target: Column D (Revenue)");

  async function copyFormula() {
    await navigator.clipboard.writeText(formula);
    setStatus("Formula copied to clipboard.");
  }

  function generateLogic() {
    setFormula('=IF(AND(B2="Enterprise", C2>50000), C2*0.12, C2*0.05)');
    setStatus("Generated formula from your prompt.");
  }

  return (
    <Shell active="ai" topActive="Formula Lab">
      <main className="flex-1 overflow-y-auto bg-[#faf6f0] p-4 pb-28 lg:p-6">
        <motion.div {...pageEnter} className="mx-auto flex h-full max-w-[1440px] flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#2e3230]">
                <WandSparkles className="size-6 text-[#4a7c59]" fill="currentColor" />
                Data Logic Builder
              </h2>
              <p className="mt-1 text-sm text-[#4a4e4a]">
                Translate plain English into complex spreadsheet formulas.
              </p>
            </div>
            <span className="hidden rounded-md border border-[#c4c8bc]/30 bg-[#eae6de] px-3 py-1 text-sm font-semibold text-[#4a7c59] md:flex">
              {status}
            </span>
          </div>

          <div className="grid min-h-[600px] flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <section className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#c4c8bc] bg-white p-4 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] transition focus-within:border-[#4a7c59] focus-within:ring-2 focus-within:ring-[#4a7c59]/20">
                <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-[#4a7c59]/10 blur-3xl transition group-focus-within:bg-[#4a7c59]/15" />
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#4a7c59]">
                  <Bot className="size-4" />
                  Describe your formula
                </label>
                <textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  className="min-h-[120px] flex-1 resize-none bg-transparent p-0 text-base text-[#2e3230] outline-none placeholder:text-[#74796e]"
                  placeholder="Calculate the total commission. If the sales team is 'Enterprise' and revenue is over ₹50,000, apply a 12% rate. Otherwise, apply a 5% rate. Ignore canceled orders."
                />
                <div className="mt-4 flex items-center justify-between border-t border-[#f0ece4] pt-4">
                  <button
                    type="button"
                    onClick={() => setStatus("Selected sample range B2:D4.")}
                    className="flex items-center gap-1 rounded-full bg-[#f0ece4] px-3 py-1.5 text-sm font-semibold text-[#4a4e4a] transition hover:bg-[#eae6de]"
                  >
                    <Table2 className="size-4" />
                    Select Data Range
                  </button>
                  <button
                    type="button"
                    onClick={generateLogic}
                    className="flex items-center gap-1 rounded-full bg-[#4a7c59] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4a7c59]/90"
                  >
                    Generate Logic
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </section>

              <section className="flex-1 rounded-2xl border border-[#c4c8bc]/50 bg-[#f5f1ea] p-4">
                <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-[#2e3230]">
                  <Sparkles className="size-5 text-[#705c30]" />
                  How AI Built This
                </h3>
                <div className="relative flex flex-col gap-5 border-l-2 border-[#e4e0d8] pl-4">
                  {[
                    ["CONDITION 1: Enterprise Tier", "Checks if Column B (Team) equals \"Enterprise\".", "B2=\"Enterprise\"", terra.primary],
                    ["CONDITION 2: Revenue Threshold", "Ensures Column C (Revenue) is strictly greater than 50,000.", "C2>50000", terra.tertiary],
                    ["ACTION: Apply Rates", "Wraps logic in an IF statement. Multiplies revenue by 0.12 if true, 0.05 if false.", "", terra.muted],
                  ].map(([title, body, code, color]) => (
                    <div key={title} className="relative">
                      <div
                        className="absolute left-[-23px] top-1 size-3 rounded-full ring-4 ring-[#f5f1ea]"
                        style={{ backgroundColor: color }}
                      />
                      <p className="mb-1 text-sm font-semibold" style={{ color }}>
                        {title}
                      </p>
                      <p className="text-sm text-[#4a4e4a]">{body}</p>
                      {code ? (
                        <code className="mt-1 inline-block rounded bg-[#e4e0d8] px-1.5 py-0.5 font-mono text-sm text-[#2e3230]">
                          {code}
                        </code>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <section className="rounded-2xl bg-[#2e3230] p-4 text-[#f5f0e8] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.15)]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#f5f0e8]/70">
                    Generated Formula
                  </span>
                  <button
                    type="button"
                    onClick={copyFormula}
                    className="text-[#f5f0e8] transition hover:text-[#8ecf9e]"
                    title="Copy"
                  >
                    <CheckCircle className="size-4" />
                  </button>
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#c4c8bc]/20 bg-[#0b1c30]/50 p-3 font-mono text-sm leading-relaxed">
                  {formula}
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("Applied formula to Column D.")}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#c8e8d0] py-2 text-sm font-semibold text-[#002110] transition hover:bg-[#4a7c59] hover:text-white"
                >
                  <CheckCircle className="size-4" />
                  Apply to Column D
                </button>
              </section>

              <section className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#c4c8bc] bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-[#c4c8bc]/50 bg-[#f5f1ea] px-4 py-2">
                  <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
                    <Search className="size-4 text-[#74796e]" />
                    Live Data Preview
                  </h3>
                  <span className="rounded bg-[#f0e8db] px-2 py-0.5 text-xs font-bold text-[#5e5548]">
                    12 rows affected
                  </span>
                </div>
                <div className="flex-1 overflow-auto bg-[#faf6f0]">
                  <table className="w-full border-collapse text-left font-mono text-sm">
                    <thead>
                      <tr className="border-b border-[#c4c8bc] bg-[#f0ece4] text-[#4a4e4a]">
                        <th className="w-12 border-r border-[#c4c8bc]/30 p-2 text-center font-normal">#</th>
                        <th className="border-r border-[#c4c8bc]/30 p-2 font-normal">B (Team)</th>
                        <th className="border-r border-[#c4c8bc]/30 p-2 font-normal">C (Rev)</th>
                        <th className="bg-[#4a7c59]/5 p-2 font-bold text-[#4a7c59]">D (Comm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["1", "SMB", "₹45,000", "₹2,250"],
                        ["2", "Enterprise", "₹85,000", "₹10,200"],
                        ["3", "Enterprise", "₹30,000", "₹1,500"],
                      ].map((row, index) => (
                        <tr
                          key={row[0]}
                          className={cn(
                            "border-b border-[#c4c8bc]/30 transition hover:bg-[#f5f1ea]",
                            index === 1 && "bg-white",
                          )}
                        >
                          {row.map((cell, cellIndex) => (
                            <td
                              key={`${row[0]}-${cellIndex}`}
                              className={cn(
                                "border-r border-[#c4c8bc]/30 p-2",
                                cellIndex === 0 && "bg-white text-center text-[#74796e]",
                                cellIndex > 1 && "text-right",
                                index === 1 && cellIndex === 3 && "relative bg-[#4a7c59]/10 font-bold text-[#4a7c59]",
                              )}
                            >
                              {index === 1 && cellIndex === 3 ? (
                                <div className="absolute inset-0 border-2 border-[#4a7c59] shadow-[inset_0_0_8px_rgba(74,124,89,0.2)]" />
                              ) : null}
                              <span className="relative">{cell}</span>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      </main>
    </Shell>
  );
}

function InsightCard({
  title,
  body,
  danger = false,
}: {
  title: string;
  body: string;
  danger?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden rounded-xl border p-6",
        danger
          ? "border-[#b83230]/20 bg-[#ffdad8] text-[#690005]"
          : "border-[#4a7c59]/20 bg-[#c8e8d0] text-[#002110]",
      )}
    >
      {!danger ? <div className="absolute -right-20 -top-20 size-64 rounded-full bg-[#4a7c59]/20 blur-3xl" /> : null}
      <div className="relative z-10">
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-1 rounded-full bg-white/45 px-3 py-1 text-sm font-semibold backdrop-blur-md",
            danger ? "text-[#b83230]" : "text-[#4a7c59]",
          )}
        >
          {danger ? <Zap className="size-4" /> : <TrendingUp className="size-4" />}
          {danger ? "Data Anomaly" : "Positive Trend Detected"}
        </div>
        <h4 className="mb-2 font-serif text-2xl font-bold">{title}</h4>
        <p className="max-w-md text-sm opacity-80">{body}</p>
      </div>
      <Link
        href={danger ? "/formula-lab" : "/workspace"}
        className={cn(
          "relative z-10 mt-6 rounded-lg py-2 text-sm font-semibold transition",
          danger
            ? "border border-[#b83230]/10 bg-white/50 hover:bg-white/70"
            : "text-[#4a7c59] hover:underline",
        )}
      >
        {danger ? "Auto-Fix Issues" : "View Source Data"}
      </Link>
    </div>
  );
}

function RecentSheetGrid({ indian = false }: { indian?: boolean }) {
  const sheets = indian
    ? ["GST Filing Tracker", "Staff Payroll - Oct", "Stock Register", "Client Invoicing"]
    : ["Global Sales 2024", "Marketing Spend Q3", "User Feedback Logs", "Employee Roster"];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {sheets.map((sheet, index) => (
        <div
          key={sheet}
          className="group cursor-pointer rounded-xl border border-[#c4c8bc]/40 bg-white p-4 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] transition hover:border-[#4a7c59]/50"
        >
          <div className="mb-4 flex h-24 items-center justify-center rounded-lg bg-[#f0ece4] text-[#74796e]/30 transition group-hover:bg-[#c8e8d0]/30">
            <Table2 className="size-10" />
          </div>
          <h4 className="mb-1 truncate font-serif text-lg font-semibold text-[#2e3230]">
            {sheet}
          </h4>
          <div className="flex items-center justify-between text-xs text-[#74796e]">
            <span>{index === 0 ? "Updated 2h ago" : index === 1 ? "Updated Yesterday" : index === 2 ? "Updated 3 days ago" : "Updated 1w ago"}</span>
            {index === 1 ? (
              <Sparkles className="size-4 text-[#4a7c59]" />
            ) : index === 3 ? (
              <Lock className="size-4 text-[#b83230]" />
            ) : (
              <span>{index === 2 ? "Me" : "group"}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function OperationsHubPage() {
  return (
    <Shell active="workspace" topActive="Projects">
      <main className="relative flex-1 overflow-y-auto bg-[#faf6f0] pb-24">
        <motion.div {...pageEnter} className="mx-auto flex max-w-[1440px] flex-col gap-10 p-6 lg:px-10 lg:py-10">
          <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="mb-2 font-serif text-4xl font-extrabold text-[#2e3230]">
                Daily Operations Hub
              </h2>
              <p className="text-base text-[#4a4e4a]">
                Here&apos;s what your data is telling you today.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#c4c8bc]/30 bg-white px-4 py-2 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
              <Table2 className="size-5 text-[#74796e]" />
              <span className="font-mono text-sm font-bold">24 Active Sheets</span>
            </div>
          </header>

          <section>
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="size-5 text-[#4a7c59]" fill="currentColor" />
              <h3 className="font-serif text-lg font-semibold">Smart Insights</h3>
              <span className="ml-auto rounded bg-[#f0ece4] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#74796e]">
                हिन्दी / EN Supported
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="md:col-span-2">
                <InsightCard
                  title="Monthly Attendance & Inventory Summary"
                  body="Office occupancy reached 88% this month. Stationery inventory is currently within budget at ₹14,200 remaining."
                />
              </div>
              <InsightCard
                danger
                title="Inconsistent entries found"
                body="12 entries in 'Client Invoicing' are missing HSN codes or have incorrect ₹ totals compared to the tax ledger."
              />
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-lg font-semibold">Recent Sheets</h3>
              <button className="text-sm font-semibold text-[#74796e] transition hover:text-[#4a7c59]">
                View All
              </button>
            </div>
            <RecentSheetGrid indian />
          </section>
        </motion.div>
      </main>
    </Shell>
  );
}

function MockGrid({ localized = false }: { localized?: boolean }) {
  const rows = localized
    ? [
        ["Region", "Q1 Revenue (₹)", "Q2 Revenue (₹)", "Growth Trend"],
        ["North India", "₹ 12,45,000", "₹ 14,50,000", "+16.4%"],
        ["West India", "₹ 9,80,000", "₹ 11,00,000", "+12.2%"],
        ["Total", "₹ 22,25,000", "₹ 25,50,000", ""],
      ]
    : [
        ["Region", "Q1 Revenue", "Q2 Revenue", "Growth Trend"],
        ["North America", "₹1,245,000", "₹1,450,000", "+16.4%"],
        ["EMEA", "₹980,000", "₹1,100,000", "+12.2%"],
        ["Total", "₹2,225,000", "₹2,550,000", ""],
      ];

  return (
    <div className="flex h-[calc(100vh-220px)] flex-col overflow-hidden rounded-xl border border-[#74796e] bg-white shadow-sm">
      <div className="flex items-center gap-4 overflow-x-auto whitespace-nowrap border-b border-[#74796e] bg-[#f5f1ea] p-2 text-sm text-[#4a4e4a]">
        <span className="rounded border border-[#74796e] bg-[#f0ece4] px-2 py-1 font-mono text-[13px]">
          C4
        </span>
        <div className="flex flex-1 items-center gap-2">
          <span className="font-bold text-[#4a7c59]">fx</span>
          <input
            readOnly
            className="h-6 w-full bg-transparent px-2 font-mono text-[13px] text-[#2e3230] outline-none"
            value="=SUM(C2:C3)"
          />
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10 bg-[#f0ece4]">
            <tr>
              <th className="w-12 border border-[#74796e]/50 px-4 py-2 text-center text-xs font-semibold text-[#4a4e4a]" />
              {["A", "B", "C", "D"].map((column) => (
                <th
                  key={column}
                  className="border border-[#74796e]/50 px-4 py-2 text-xs font-semibold tracking-wider text-[#4a4e4a]"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="border border-[#74796e]/50 bg-[#f5f1ea] px-2 py-2 text-center text-xs font-semibold text-[#4a4e4a]">
                  {rowIndex + 1}
                </td>
                {row.map((cell, colIndex) => (
                  <td
                    key={`${rowIndex}-${colIndex}`}
                    className={cn(
                      "border border-[#74796e]/50 px-4 py-2",
                      colIndex > 0 && rowIndex > 0 && "font-mono text-[13px]",
                      rowIndex === 3 && colIndex === 2 && "relative border-2 border-[#4a7c59] bg-[#78a886]/10 font-bold",
                    )}
                  >
                    {cell}
                    {rowIndex > 0 && colIndex === 3 && cell ? (
                      <span className="ml-2 inline-flex items-center gap-1 text-[#4a7c59]">
                        <TrendingUp className="size-4" />
                      </span>
                    ) : null}
                    {rowIndex === 3 && colIndex === 2 ? (
                      <div className="absolute -bottom-1 -right-1 size-2 rounded-full bg-[#4a7c59]" />
                    ) : null}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="border border-[#74796e]/50 bg-[#f5f1ea] px-2 py-2 text-center text-xs font-semibold text-[#4a4e4a]">
                5
              </td>
              {Array.from({ length: 4 }).map((_, index) => (
                <td key={index} className="border border-[#74796e]/50 px-4 py-2" />
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      {localized ? (
        <div className="flex gap-2 border-t border-[#74796e] p-4">
          <Link
            href="/excel"
            className="flex items-center gap-1 rounded-xl bg-[#4a7c59] px-6 py-2 text-xs font-semibold tracking-wider text-white shadow-sm"
          >
            <Plus className="size-5" />
            Add New Row
          </Link>
          <Link
            href="/formula-lab"
            className="flex items-center gap-1 rounded-xl bg-[#f0e8db] px-6 py-2 text-xs font-semibold tracking-wider text-[#5e5548]"
          >
            <Zap className="size-5" />
            Quick Entry
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function LocalizedWorkspacePage() {
  return (
    <Shell active="sheets" topActive="Formula Lab">
      <main className="relative z-10 flex flex-1 flex-col overflow-hidden bg-[#faf6f0]">
        <motion.div {...pageEnter} className="flex-1 overflow-auto p-4 pb-28 lg:p-6">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h1 className="font-serif text-2xl font-bold text-[#2e3230]">
                  Monthly Inventory & Sales Registry
                </h1>
                <p className="mt-1 flex items-center gap-1 text-sm text-[#4a4e4a]">
                  <span className="size-2 rounded-full bg-[#d4ccbf]" />
                  Auto-saved to Aura Cloud
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-lg bg-[#c8e8d0] px-2 py-1 text-xs font-semibold tracking-wider text-[#002110] shadow-[0_0_20px_5px_rgba(74,124,89,0.15)]">
                <Sparkles className="size-4" />
                Insights Ready
              </span>
            </div>
            <MockGrid localized />
          </div>
        </motion.div>
        <button className="fixed bottom-10 right-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#4a7c59] text-white shadow-[0_10px_25px_-5px_rgba(0,0,0,0.3)] transition hover:scale-105 lg:bottom-6">
          <Mic className="size-7" />
        </button>
      </main>
    </Shell>
  );
}

export function WorkspacePage() {
  return (
    <Shell active="workspace" topActive="Projects">
      <main className="relative z-10 flex flex-1 flex-col overflow-hidden bg-[#faf6f0]">
        <motion.div {...pageEnter} className="flex-1 overflow-auto p-4 pb-28 lg:p-6">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h1 className="font-serif text-2xl font-bold text-[#2e3230]">
                  Q3 Global Sales Analysis
                </h1>
                <p className="mt-1 flex items-center gap-1 text-sm text-[#4a4e4a]">
                  <span className="size-2 rounded-full bg-[#8ecf9e]" />
                  Auto-saved to Aura Cloud
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-lg bg-[#c8e8d0] px-2 py-1 text-xs font-semibold text-[#002110] shadow-[0_0_20px_5px_rgba(74,124,89,0.15)]">
                <Sparkles className="size-4" />
                Insights Ready
              </span>
            </div>
            <MockGrid />
          </div>
        </motion.div>
        <button className="fixed bottom-10 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#4a7c59] text-white shadow-lg transition hover:scale-105 lg:bottom-6">
          <Mic className="size-6" />
        </button>
      </main>
    </Shell>
  );
}

export function ProjectHubPage() {
  return (
    <Shell active="workspace" topActive="Projects">
      <main className="relative flex-1 overflow-y-auto bg-[#faf6f0] pb-24">
        <motion.div {...pageEnter} className="mx-auto flex max-w-7xl flex-col gap-10 p-6 lg:px-10 lg:py-10">
          <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="mb-2 font-serif text-4xl font-bold text-[#2e3230] md:text-5xl">
                Workspace Overview
              </h2>
              <p className="text-base text-[#4a4e4a]">
                Here&apos;s what your data is telling you today.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#c4c8bc]/30 bg-white px-4 py-2 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
              <Table2 className="size-5 text-[#74796e]" />
              <span className="font-mono text-sm font-bold text-[#2e3230]">
                24 Active Sheets
              </span>
            </div>
          </header>

          <section>
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="size-5 text-[#4a7c59]" fill="currentColor" />
              <h3 className="font-serif text-xl font-semibold text-[#2e3230]">
                Smart Insights
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="md:col-span-2">
                <InsightCard
                  title="Q3 Revenue Projection is exceeding targets by 14.2%"
                  body="Based on recent entries in 'Global Sales 2024', your growth rate has accelerated in the EU region."
                />
              </div>
              <InsightCard
                danger
                title="Inconsistent entries found"
                body="12 cells in 'Marketing Spend' have unusual date formats compared to the column schema."
              />
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#2e3230]">
                Recent Sheets
              </h3>
              <button className="text-xs font-semibold tracking-wide text-[#74796e] transition hover:text-[#4a7c59]">
                View All
              </button>
            </div>
            <RecentSheetGrid />
          </section>
        </motion.div>
      </main>
    </Shell>
  );
}
