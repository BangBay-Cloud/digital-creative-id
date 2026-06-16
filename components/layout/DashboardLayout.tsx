"use client";

import { useEffect, useState } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return localStorage.getItem("sidebar-collapsed") === "true";
  });

  return (
    <div
      className="
        flex
        h-screen
        overflow-hidden
        bg-[#050A14]
        text-white
      "
    >
      {/* SIDEBAR */}

      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* CONTENT */}

      <div
        className="
          flex
          min-w-0
          flex-1
          flex-col
        "
      >
        {/* NAVBAR */}

        <div className="p-4 pb-0">
          <Navbar />
        </div>

        {/* PAGE */}

        <main
          className="
            flex-1
            overflow-y-auto
            p-4
            pt-4
          "
        >
          <div
            className="
              min-h-full
            "
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
