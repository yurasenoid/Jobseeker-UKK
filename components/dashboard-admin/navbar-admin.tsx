"use client";
import React, { useEffect, useState } from "react";

export default function Navbar() {
  const [userName, setUserName] = useState<string>("Guest");
  const [initial, setInitial] = useState<string>("G");

  const APP_KEY = process.env.NEXT_PUBLIC_APP_KEY || "";

  useEffect(() => {
    const fetchProfile = async () => {
      const TOKEN = localStorage.getItem("token");
      if (!TOKEN) return; // belum login

      try {
        const res = await fetch(
          "https://learn.smktelkom-mlg.sch.id/jobsheeker/companies/me",
          {
            headers: {
              "APP-KEY": APP_KEY,
              Authorization: `Bearer ${TOKEN}`,
            },
          }
        );

        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || "Gagal fetch profile");

        const name = data?.data?.user?.name || "Guest";
        setUserName(name);
        setInitial(name.charAt(0).toUpperCase());
      } catch (err: any) {
        console.error("Error fetch profile:", err);
      }
    };

    fetchProfile();
  }, []);

  return (
    <nav className="w-full px-8 flex flex-row-reverse justify-between items-center sticky top-0 z-50 pt-5">
      <div className="flex gap-2 flex-row">
        {/* Notifikasi */}
        <button className="p-4 bg-white rounded-full border border-gray-300">
          <img
            src="/icon/notification-icon.svg"
            alt="Notification Icon"
            className="cursor-pointer w-6 h-6"
          />
        </button>

        {/* Profil user */}
        <div className="flex gap-3 items-center pr-5 bg-white p-2 border border-gray-300 rounded-full">
          {/* Avatar huruf awal */}
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-lg">
            {initial}
          </div>

          <div className="flex flex-col">
            <p className="text-[16px] text-gray-950 font-semibold">{userName}</p>
          </div>

          <img
            src="/icon/arrow-down.svg"
            alt="Arrow Down Icon"
            className="cursor-pointer w-6 h-6"
          />
        </div>
      </div>
    </nav>
  );
}
