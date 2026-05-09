"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mic, Sparkles, Table2 } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/excel", label: "Excel Workspace", labelHi: "स्प्रेडशीट", icon: Table2 },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#faf6f0] md:flex-row">
      <aside className="flex w-full shrink-0 flex-col border-b border-[#c4c8bc]/50 bg-[#f5f1ea] md:w-64 md:border-b-0 md:border-r">
        <div className="flex items-center gap-2 px-4 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4a7c59] text-white shadow-sm">
            <Sparkles className="size-4" fill="currentColor" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-lg font-semibold tracking-tight text-[#4a7c59]">
              AuraSheet
            </p>
            <p className="truncate text-xs font-semibold text-[#74796e]">
              हिंदी · English
            </p>
          </div>
        </div>
        <nav className="flex gap-1 px-2 pb-3 md:flex-col md:px-2">
          {nav.map(({ href, label, labelHi, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-all md:w-full",
                  active
                    ? "translate-x-1 bg-[#c8e8d0] text-[#2a6038] shadow-sm"
                    : "text-[#4a4e4a] hover:bg-[#eae6de] hover:text-[#4a7c59]",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden />
                <span className="flex flex-col items-start leading-tight">
                  <span>{label}</span>
                  <span className="text-[0.65rem] font-normal opacity-80">
                    {labelHi}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto space-y-2 border-t border-[#c4c8bc]/50 p-3">
          <Link
            href="/formula-lab"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4a7c59] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#4a7c59]/90"
          >
            <Sparkles className="size-4" />
            AI Builder
          </Link>
          <ThemeToggle />
          <Button variant="outline" className="w-full gap-2" size="sm" disabled>
            <Mic className="size-4" />
            Voice (next)
          </Button>
        </div>
      </aside>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-[#faf6f0]">
        {children}
      </div>
    </div>
  );
}
