import { AppShell } from "@/components/layout/app-shell";

export default function SuiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
