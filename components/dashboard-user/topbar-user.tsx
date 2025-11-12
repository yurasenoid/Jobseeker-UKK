"use client";
import { Bell, Search, LogOut } from "lucide-react";
import Image from "next/image";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 flex justify-between items-center px-8 py-3 shadow-sm">
      {/* Search bar */}
      <div className="relative w-1/3">
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Cari lowongan, perusahaan..."
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm text-gray-700"
        />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-6">
        {/* Notification */}
        <button className="relative">
          <Bell className="text-gray-600 hover:text-orange-500" size={20} />
          <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
            2
          </span>
        </button>

        {/* User */}
        <div className="flex items-center gap-3">
          <Image
            src="/user-avatar.png"
            alt="User Avatar"
            width={36}
            height={36}
            className="rounded-full"
          />
          <div className="text-sm">
            <p className="font-medium text-gray-800">Aisen Noid</p>
            <p className="text-gray-500 text-xs">Society</p>
          </div>
        </div>

        {/* Logout */}
        <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-orange-600">
          <LogOut size={18} /> Keluar
        </button>
      </div>
    </header>
  );
}
