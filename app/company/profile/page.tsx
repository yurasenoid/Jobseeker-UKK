"use client";
import React, { useEffect, useState } from "react";

interface UserData {
  name?: string;
  email?: string;
  password?: string;
  address?: string;
  description?: string;
}

export default function UserProfile() {
  const [user, setUser] = useState<UserData | null>(null);
  const [form, setForm] = useState<UserData>({
    name: "",
    email: "",
    password: "",
    address: "",
    description: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const APP_KEY = process.env.NEXT_PUBLIC_APP_KEY || "";

  useEffect(() => {
    const fetchProfile = async () => {
      const TOKEN = localStorage.getItem("token");
      if (!TOKEN) return alert("Anda belum login!");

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
        if (!res.ok) throw new Error(data?.message || "Gagal fetch profil");

        const userData: UserData = {
          ...data?.data?.user,
          address: data?.data?.address,
          description: data?.data?.description,
        };

        setUser(userData);
        setForm({
          name: userData.name || "",
          email: userData.email || "",
          password: "",
          address: userData.address || "",
          description: userData.description || "",
        });
      } catch (err: any) {
        console.error("Gagal fetch profil:", err);
        alert("Error fetch profil: " + err.message);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    setLoading(true);
    const TOKEN = localStorage.getItem("token");
    if (!TOKEN) return alert("Token tidak ditemukan!");

    try {
      const res = await fetch(
        "https://learn.smktelkom-mlg.sch.id/jobsheeker/companies/me",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "APP-KEY": APP_KEY,
            Authorization: `Bearer ${TOKEN}`,
          },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Gagal update profil");

      setUser({ ...user, ...form, password: undefined });
      setIsEditing(false);
    } catch (err: any) {
      console.error("Gagal update profil:", err);
      alert("Error update profil: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Memuat data...
      </div>
    );

  const initial = user?.name?.charAt(0).toUpperCase() || "?";

  return (
    <div className="w-full py-12 px-8">
      {/* Header card */}
      <div className="flex items-center gap-4 mb-6 bg-white px-6 py-6 rounded-4xl border border-gray-200">
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-3xl font-semibold">
          {initial}
        </div>
        <div className="flex flex-col">
          <h1 className="text-2xl font-semibold text-gray-900">{user?.name}</h1>
          <p className="text-gray-500">{user?.email}</p>
        </div>
        <button
          onClick={() => setIsEditing(true)}
          className="ml-auto bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 rounded-full"
        >
          Edit Profil
        </button>
      </div>

      {/* Form input bawah (plain, tidak dalam card) */}
      <div className="flex flex-col gap-4">
        {/* Nama & Email sejajar */}
        <div className="flex gap-4">
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-gray-600 font-medium">Nama</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              disabled={!isEditing}
              className={`border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                !isEditing ? "bg-gray-50 cursor-not-allowed" : ""
              }`}
            />
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-gray-600 font-medium">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              disabled={!isEditing}
              className={`border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                !isEditing ? "bg-gray-50 cursor-not-allowed" : ""
              }`}
            />
          </div>
        </div>

        {/* Alamat full width */}
        <div className="flex flex-col gap-1">
          <label className="text-gray-600 font-medium">Alamat</label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            disabled={!isEditing}
            className={`border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-100 ${
              !isEditing ? "bg-gray-50 cursor-not-allowed" : ""
            }`}
          />
        </div>

        {/* Deskripsi full width */}
        <div className="flex flex-col gap-1">
          <label className="text-gray-600 font-medium">Deskripsi</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            disabled={!isEditing}
            className={`border border-gray-300 rounded-lg px-3 py-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-100 ${
              !isEditing ? "bg-gray-50 cursor-not-allowed" : ""
            }`}
          />
        </div>

        {/* Password & tombol simpan/batal hanya saat edit */}
        {isEditing && (
          <>
            <div className="flex flex-col gap-1">
              <label className="text-gray-600 font-medium">Password Baru</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Kosongkan jika tidak ingin ganti"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-6 py-3 rounded-full"
              >
                Batal
              </button>
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-3 rounded-full"
              >
                {loading ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
