"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface CustomDatePickerProps {
    label: string;
    name: string;
    value: string;
    onSelect: (isoDate: string) => void;
    error?: string;
}

export const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ label, name, value, onSelect, error }) => {
    const [open, setOpen] = useState(false);
    const [viewDate, setViewDate] = useState(() => {
        const d = value ? new Date(value) : new Date();
        return new Date(d.getFullYear(), d.getMonth(), 1);
    });
    const [view, setView] = useState<"month" | "year">("month");
    const ref = useRef<HTMLDivElement | null>(null);

    // tutup datepicker saat klik di luar
    useEffect(() => {
        const handleOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handleOutside);
        return () => document.removeEventListener("mousedown", handleOutside);
    }, []);

    // update viewDate jika value berubah
    useEffect(() => {
        if (value) {
            const d = new Date(value);
            setViewDate(new Date(d.getFullYear(), d.getMonth(), 1));
        }
    }, [value]);

    const formatDisplay = (iso?: string) => {
        if (!iso) return "";
        const d = new Date(iso);
        return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    };

    const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
    const firstWeekday = (y: number, m: number) => new Date(y, m, 1).getDay();

    const onPickDate = (day: number) => {
        const dt = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
        onSelect(iso);
        setOpen(false);
    };

    const prevMonth = () => setViewDate(v => new Date(v.getFullYear(), v.getMonth() - 1, 1));
    const nextMonth = () => setViewDate(v => new Date(v.getFullYear(), v.getMonth() + 1, 1));

    const startYear = Math.floor(viewDate.getFullYear() / 12) * 12;
    const monthName = viewDate.toLocaleString("id-ID", { month: "long" });
    const yearNum = viewDate.getFullYear();
    const totalDays = daysInMonth(viewDate.getFullYear(), viewDate.getMonth());
    const startWeekday = firstWeekday(viewDate.getFullYear(), viewDate.getMonth());

    return (
        <div className="relative w-full" ref={ref}>
            <p className={error ? "text-red-600 font-medium" : ""}>{label}</p>
            <div
                className={`border ${error ? "border-red-500" : "border-gray-300"} rounded-full p-3 px-6 w-full mt-1 flex items-center justify-between cursor-pointer`}
                onClick={() => setOpen(s => !s)}
            >
                <span className={`${value ? "text-gray-800" : "text-gray-400"}`}>
                    {value ? formatDisplay(value) : "Pilih tanggal lahir"}
                </span>
                <Image src="/icon/calendar-icon.svg" alt="Cal" width={20} height={20} />
            </div>

            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            {open && (
                <div className="absolute z-30 mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg p-4 w-72">
                    {/* Header bulan/tahun */}
                    <div className="flex items-center justify-between mb-3">
                        <button
                            onClick={view === "month" ? prevMonth : () => setViewDate(v => new Date(v.getFullYear() - 12, v.getMonth(), 1))}
                            className="px-2 py-1 rounded-full cursor-pointer"
                        >
                            <Image src="/icon/arrow-down.svg" alt="prev" width={14} height={14} className={view === "month" ? "rotate-90" : ""} />
                        </button>

                        <div className="text-sm font-medium cursor-pointer select-none" onClick={() => setView(view === "month" ? "year" : "month")}>
                            {monthName} {yearNum}
                        </div>

                        <button
                            onClick={view === "month" ? nextMonth : () => setViewDate(v => new Date(v.getFullYear() + 12, v.getMonth(), 1))}
                            className="px-2 py-1 rounded-full cursor-pointer"
                        >
                            <Image src="/icon/arrow-down.svg" alt="next" width={14} height={14} className={view === "month" ? "-rotate-90" : "rotate-180"} />
                        </button>
                    </div>

                    {view === "month" ? (
                        <>
                            <div className="grid grid-cols-7 gap-1 text-xs text-gray-500 mb-2">
                                {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map(d => (
                                    <div key={d} className="text-center">{d}</div>
                                ))}
                            </div>

                            <div className="grid grid-cols-7 gap-2">
                                {Array.from({ length: startWeekday }).map((_, i) => <div key={"blank-" + i} />)}
                                {Array.from({ length: totalDays }).map((_, i) => {
                                    const day = i + 1;
                                    const isSelected =
                                        value &&
                                        new Date(value).getFullYear() === viewDate.getFullYear() &&
                                        new Date(value).getMonth() === viewDate.getMonth() &&
                                        new Date(value).getDate() === day;
                                    return (
                                        <button
                                            key={day}
                                            onClick={() => onPickDate(day)}
                                            className={`py-2 text-sm rounded-full ${isSelected ? "bg-blue-600 text-white" : "hover:bg-blue-50"}`}
                                        >
                                            {day}
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    ) : (
                        <div className="grid grid-cols-4 gap-2">
                            {Array.from({ length: 12 }).map((_, i) => {
                                const y = startYear + i;
                                return (
                                    <button
                                        key={y}
                                        onClick={() => { setViewDate(new Date(y, viewDate.getMonth(), 1)); setView("month"); }}
                                        className={`py-2 rounded-lg ${y === viewDate.getFullYear() ? "bg-blue-600 text-white" : "hover:bg-blue-50"}`}
                                    >
                                        {y}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    <div className="mt-3 text-xs text-gray-500">
                        Klik tanggal untuk memilih. Klik bulan/tahun untuk pilih tahun. Gunakan panah untuk pindah bulan/tahun.
                    </div>
                </div>
            )}
        </div>
    );
};
