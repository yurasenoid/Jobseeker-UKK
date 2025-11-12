"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CustomDatePicker } from "../../component/customDatePicker";

const API_URL = process.env.NEXT_PUBLIC_API_URL + "/available-positions";
const APP_KEY = process.env.NEXT_PUBLIC_APP_KEY || "";

export default function AvailablePositionsPanel() {
  const [positions, setPositions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 5;

  const [form, setForm] = useState({
    position_name: "",
    capacity: "",
    description: "",
    submission_start_date: "",
    submission_end_date: "",
  });

  // 🔹 Format Date -> dd-mm-yyyy
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    const d = String(date.getDate()).padStart(2, "0");
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const y = date.getFullYear();
    return `${d}-${m}-${y}`;
  };

  // 🔹 Convert dd-mm-yyyy -> yyyy-mm-dd HH:mm:ss
  const parseDate = (ddmmyyyy: string) => {
    if (!ddmmyyyy) return "";
    const [d, m, y] = ddmmyyyy.split("-");
    return `${y}-${m}-${d} 12:00:00`;
  };

  // 🔹 Fetch posisi
  const fetchPositions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "APP-KEY": APP_KEY,
        },
      });

      if (!res.ok) throw new Error(`Gagal fetch (${res.status})`);
      const data = await res.json();

      let items = data?.data || [];
      setPositions(items);

      // Hitung total pages dari data
      if (data?.meta?.total && data?.meta?.quantity) {
        setTotalPages(Math.ceil(data.meta.total / data.meta.quantity));
      } else {
        // fallback manual pagination
        setTotalPages(Math.ceil(items.length / pageSize));
      }
    } catch (err) {
      console.error("Gagal fetch posisi:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  // Ambil data hanya untuk halaman aktif
  const paginatedPositions = positions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // 🔹 Handle input
  const handleChange = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  // 🔹 Submit data (POST / PUT)
  const handleSubmit = async () => {
    if (!form.position_name) {
      alert("Nama posisi wajib diisi!");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const method = isEditing ? "PUT" : "POST";
      const url = isEditing ? `${API_URL}/${editId}` : API_URL;

      const payload: any = {
        position_name: form.position_name,
        capacity: Number(form.capacity),
        description: form.description,
        submission_start_date: parseDate(form.submission_start_date),
        submission_end_date: parseDate(form.submission_end_date),
      };

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "APP-KEY": APP_KEY,
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Gagal menyimpan data (${res.status})`);
      await fetchPositions();

      // Reset form
      setForm({
        position_name: "",
        capacity: "",
        description: "",
        submission_start_date: "",
        submission_end_date: "",
      });
      setIsFormOpen(false);
      setIsEditing(false);
      setEditId(null);
    } catch (err: any) {
      console.error("Error submit:", err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Hapus data
  const handleDelete = async (uuid: string) => {
    if (!confirm("Yakin ingin menghapus posisi ini?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/${uuid}`, {
        method: "DELETE",
        headers: {
          "APP-KEY": APP_KEY,
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error(`Gagal menghapus (${res.status})`);
      await fetchPositions();
    } catch (err) {
      console.error("Gagal hapus:", err);
    }
  };

  // 🔹 Edit data
  const handleEdit = (item: any) => {
    const toDDMMYYYY = (dateStr: string) => {
      if (!dateStr) return "";
      const date = new Date(dateStr);
      const d = String(date.getDate()).padStart(2, "0");
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const y = date.getFullYear();
      return `${d}-${m}-${y}`;
    };

    setForm({
      position_name: item.position_name || item.position,
      capacity: item.capacity || "",
      description: item.description || "",
      submission_start_date: toDDMMYYYY(item.submission_start_date || item.start),
      submission_end_date: toDDMMYYYY(item.submission_end_date || item.end),
    });
    setEditId(item.uuid || item.id);
    setIsEditing(true);
    setIsFormOpen(true);
  };

  // ========================================================================
  return (
    <div className="flex flex-col gap-6 px-8 py-12 bg-transparent">
      
      {!isFormOpen && (
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-semibold text-gray-900">
              Daftar Pekerjaan
            </h1>
            <p className="text-gray-500 mt-2 text-[16px]">
              Riwayat posisi pekerjaan yang telah Anda buat dan kelola di sini.
            </p>
          </div>
          <button
            onClick={() => {
              setIsFormOpen(true);
              setIsEditing(false);
            }}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition-all"
          >
            <Image src="/icon/plus-icon.svg" alt="Tambah" width={20} height={20} />
            Tambah Posisi
          </button>
        </div>
      )}

      {/* FORM */}
      {isFormOpen ? (
        <div className="flex flex-col gap-4">
          <h2 className="text-4xl font-semibold text-gray-900">
            {isEditing ? "Edit Posisi" : "Tambah Posisi Baru"}
          </h2>

          <div className="grid grid-cols-2 gap-6 mt-6">
            <div className="flex flex-col gap-2">
              <label className="text-gray-600 font-medium">Nama Posisi</label>
              <input
                type="text"
                value={form.position_name}
                onChange={(e) => handleChange("position_name", e.target.value)}
                placeholder="Contoh: Frontend Developer"
                className="border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-600 font-medium">Kapasitas</label>
              <input
                type="number"
                value={form.capacity}
                onChange={(e) => handleChange("capacity", e.target.value)}
                placeholder="Contoh: 3"
                className="border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none"
              />
            </div>

            <div className="flex flex-col gap-2 col-span-2">
              <label className="text-gray-600 font-medium">Deskripsi</label>
              <textarea
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Tuliskan deskripsi singkat posisi ini..."
                className="border border-gray-200 rounded-lg px-4 py-3 resize-none h-24 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none"
              />
            </div>

            <CustomDatePicker
              label="Tanggal Mulai (dd-mm-yyyy)"
              name="submission_start_date"
              value={form.submission_start_date}
              onSelect={(val) => handleChange("submission_start_date", val)}
            />
            <CustomDatePicker
              label="Tanggal Berakhir (dd-mm-yyyy)"
              name="submission_end_date"
              value={form.submission_end_date}
              onSelect={(val) => handleChange("submission_end_date", val)}
            />
          </div>

          <div className="flex justify-start gap-4 mt-8">
            <button
              onClick={() => setIsFormOpen(false)}
              className="px-6 py-3 rounded-full bg-blue-100 text-blue-800 hover:bg-gray-200"
            >
              Batal
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`px-6 py-3 rounded-lg text-white ${loading
                  ? "bg-blue-600 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
              {loading
                ? "Menyimpan..."
                : isEditing
                  ? "Simpan Perubahan"
                  : "Simpan"}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="overflow-hidden mt-2">
            <table className="w-full text-left table-fixed">
              <thead className="text-gray-500 text-base font-normal">
                <tr>
                  <th className="py-3  font-normal w-84">Nama Posisi</th>
                  <th className="py-3 font-normal w-24">Kapasitas</th>
                  <th className="py-3 font-normal w-24">Mulai</th>
                  <th className="py-3 font-normal w-24">Berakhir</th>
                  <th className="py-3 pr-5 text-right font-normal w-24"></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6 text-gray-500">
                      Memuat data...
                    </td>
                  </tr>
                ) : paginatedPositions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6 text-gray-500">
                      Belum ada posisi tersedia.
                    </td>
                  </tr>
                ) : (
                  paginatedPositions.map((item) => (
                    <tr
                      key={item.uuid || item.id}
                      className=" hover:bg-gray-50 transition"
                    >
                      <td className=" py-4 text-gray-900 truncate">
                        {item.position_name}
                      </td>
                      <td className="py-4 text-gray-700">
                        {item.capacity}
                      </td>
                      <td className="py-4 text-gray-700">
                        {formatDate(item.submission_start_date)}
                      </td>
                      <td className="py-4 text-gray-700">
                        {formatDate(item.submission_end_date)}
                      </td>
                      <td className="pr-4 py-4 flex justify-end gap-3">
                        <button
                          onClick={() => handleEdit(item)}
                          className="px-4 py-2 text-sm rounded-lg bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.uuid || item.id)}
                          className="px-4 py-2 text-sm rounded-lg bg-red-100 text-red-800 hover:bg-red-200"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>


          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-6">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`w-9 h-9 flex items-center justify-center border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                }`}
            >
              &lt;
            </button>

            {Array.from({ length: totalPages || 1 }, (_, i) => i + 1).map(
              (num) => (
                <button
                  key={num}
                  onClick={() => setCurrentPage(num)}
                  className={`w-9 h-9 flex items-center justify-center border rounded-lg font-medium transition ${currentPage === num
                      ? "bg-blue-600 border-blue-700 text-white"
                      : "border-gray-300 text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  {num}
                </button>
              )
            )}

            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(p + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className={`w-9 h-9 flex items-center justify-center border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
                }`}
            >
              &gt;
            </button>
          </div>
        </>
      )}
    </div>
  );
}
