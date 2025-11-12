"use client";

import { useEffect, useState } from "react";
import SearchBar from "@/app/component/landingpage/searchBar";

interface Job {
  id: string;
  position_name: string;
  description: string;
  submission_start_date: string;
  submission_end_date: string;
  capacity: number;
  company_name?: string;
  location?: string;
  salary_min?: number;
  salary_max?: number;
  work_mode?: string;
}

export default function FindJobPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          "https://learn.smktelkom-mlg.sch.id/jobsheeker/available-positions/active?page=1&quantity=50",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`, // token dari .env
              "app-key": "441439f74c994f1c9641e7eb6cadd7ae12fa1e72",
            },
            cache: "no-store",
          }
        );

        if (!res.ok) throw new Error("Gagal mengambil data lowongan");

        const data = await res.json();

        // Sesuaikan dengan struktur API yang kamu jelaskan sebelumnya:
        // data.data.positions → array berisi daftar lowongan
        const jobList =
          data?.data?.positions && Array.isArray(data.data.positions)
            ? data.data.positions
            : [];

        setJobs(jobList);
      } catch (err: any) {
        setError(err.message || "Terjadi kesalahan saat mengambil data");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-96 text-gray-500">
        Loading data lowongan...
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center h-96 text-red-500">
        {error}
      </div>
    );

  if (jobs.length === 0)
    return (
      <div className="flex justify-center items-center h-96 text-gray-500">
        Tidak ada lowongan aktif saat ini.
      </div>
    );

  return (
    <div className="flex flex-col gap-8 relative">
      {/* Header + Search */}
      <div className="sticky top-0 z-20 bg-gray-50 pb-4 pt-6 px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-950">
          Cari Lowongan Terbaik Untukmu!
        </h1>
        <p className="text-gray-500 mt-1 mb-4 text-[15px] md:text-[16px]">
          Temukan peluang luar biasa dari perusahaan terbaik dan ambil langkah
          selanjutnya dalam perjalanan karirmu.
        </p>
        <SearchBar />
      </div>

      {/* Daftar Pekerjaan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 mx-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm flex flex-col gap-4 hover:shadow-md transition-all duration-200"
          >
            <div className="flex flex-col gap-2">
              <p className="text-[20px] font-medium text-gray-950">
                {job.position_name}
              </p>
              <p className="text-gray-500 text-sm line-clamp-2">
                {job.description || "Deskripsi tidak tersedia"}
              </p>
              <p className="text-sm text-gray-600">
                Kuota: <b>{job.capacity ?? "-"}</b>
              </p>
              <p className="text-sm text-red-500">
                Deadline:{" "}
                {job.submission_end_date
                  ? new Date(job.submission_end_date).toLocaleDateString("id-ID")
                  : "-"}
              </p>
            </div>

            <div className="w-full flex gap-4 mt-3">
              <button className="w-full bg-blue-600 text-white font-medium text-[16px] py-3 px-6 rounded-full hover:bg-blue-700 transition-all duration-150">
                Lamar
              </button>
              <button className="w-full bg-blue-100 text-blue-600 font-medium text-[16px] py-3 px-6 rounded-full hover:bg-blue-200 transition-all duration-150">
                Lihat Selengkapnya
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
