"use client";

export const dashboardPageHeaderClass =
  "shrink-0 flex items-center min-h-[4.5rem] px-6 border-b border-white/8 bg-[#0a0a0f] z-10";

export function DashboardPageHeader({
  title,
  leading,
  children,
  className = "",
}: {
  title: string;
  leading?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`${dashboardPageHeaderClass} gap-3 ${children ? "justify-between" : ""} ${className}`.trim()}
    >
      {leading}
      <h1 className="text-3xl font-bold text-white">{title}</h1>
      {children}
    </div>
  );
}

export function DashboardPageShell({
  header,
  children,
  className = "",
}: {
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col h-[calc(100dvh-4rem)] lg:h-[100dvh] max-h-[100dvh] overflow-hidden bg-[#0a0a0f] ${className}`.trim()}
    >
      {header}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">{children}</div>
    </div>
  );
}
