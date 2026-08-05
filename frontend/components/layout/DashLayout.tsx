"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface DashLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export default function DashLayout({ children, title, subtitle }: DashLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen grid-bg" style={{ background: "var(--bg-primary)" }}>
      {/* Responsive sidebar offset — inline media query, Tailwind-independent */}
      <style>{`
        .dash-content {
          margin-left: 0;
        }
        @media (min-width: 1024px) {
          .dash-content {
            margin-left: 256px;
          }
        }
      `}</style>

      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="dash-content min-h-screen flex flex-col">
        <Topbar
          title={title}
          subtitle={subtitle}
          onMenuClick={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
