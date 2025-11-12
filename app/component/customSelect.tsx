"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label: string;
  name: string;
  value: string;
  onSelect: (val: string) => void;
  options: Option[];
  error?: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({ label, name, value, onSelect, options, error }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const selected = options.find(o => o.value === value);

  return (
    <div className="relative" ref={ref}>
      <p className={error ? "text-red-600 font-medium" : ""}>{label}</p>
      <div
        className={`border ${error ? "border-red-500" : "border-gray-300"} rounded-full p-3 px-6 mt-1 flex justify-between items-center cursor-pointer transition-all`}
        onClick={() => setOpen(s => !s)}
      >
        <span className={value ? "text-gray-800" : "text-gray-400"}>
          {selected ? selected.label : "Pilih"}
        </span>
        <Image src="/icon/arrow-down.svg" alt="Chev" width={16} height={16} className={`transform transition-transform ${open ? "rotate-180" : "rotate-0"}`} />
      </div>

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

      {open && (
        <div className="absolute z-20 mt-2 w-full bg-white border border-gray-200 rounded-2xl shadow-lg">
          {options.map(opt => (
            <div
              key={opt.value}
              onClick={() => { onSelect(opt.value); setOpen(false); }}
              className={`px-6 py-3 cursor-pointer hover:bg-blue-50 ${opt.value === value ? "bg-blue-50 text-blue-700" : ""}`}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
