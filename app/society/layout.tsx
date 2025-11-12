"use client";

import Sidebar from "@/components/dashboard-user/sidebar-user";
import Navbar from "@/components/dashboard-user/navbar-user";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar tetap di kiri */}
      <div className="w-[280px] h-full fixed left-0 top-0 z-20 bg-gray-50 ">
        <Sidebar />
      </div>

      {/* Area kanan */}
      <div className="flex flex-col flex-1 ml-[280px] h-full">
        {/* Navbar tetap di atas */}
        <div className="fixed top-0 left-[280px] right-0 z-10 bg-gray-50  flex items-center px-6 pb-3">
          <Navbar />
        </div>

        {/* Konten utama (scroll di sini aja) */}
        <main className="flex-1 overflow-y-auto mt-3 pt-[72px] px-8 pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}
