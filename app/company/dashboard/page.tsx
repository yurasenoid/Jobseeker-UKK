'use client';

import Image from "next/image";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 mx-4">
      <div className="mx-4 mt-12">
        <h1 className="text-4xl font-semibold text-gray-900">Selamat Datang, Aisen</h1>
        <p className="text-gray-500 mt-1 text-[16px]">Lihat aktivitas dan rekomendasi kariermu di sini.</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mx-4">
        <div className="bg-white h-fit rounded-xl border-gray-200 border-1 shadow-sm p-6 font-medium flex flex-col">
          <div className="text-6xl pb-6 font-semibold">29</div>
          <div className="flex flex-row justify-between items-center">
            <div className="text-[18px] text-gray-600">Lamaran Terkirim</div>
            
            <div className="p-2 bg-orange-100 rounded-lg">
              <Image src="/icon/send-2.svg" alt="Briefcase Icon" width={24} height={24} className=" " />
            </div>
          </div>
        </div><div className="bg-white h-fit rounded-xl border-gray-200 border-1 shadow-sm p-6 font-medium flex flex-col">
          <div className="text-6xl pb-6 font-semibold">29</div>
          <div className="flex flex-row justify-between items-center">
            <div className="text-[18px] text-gray-600">Lamaran Diterima</div>
            
            <div className="p-2 bg-green-100 rounded-lg">
              <Image src="/icon/success-icon.svg" alt="Briefcase Icon" width={24} height={24} className=" " />
            </div>
          </div>
          
        </div>
        <div className="bg-white h-fit rounded-xl border-gray-200 border-1 shadow-sm p-6 font-medium flex flex-col">
          <div className="text-6xl pb-6 font-semibold">29</div>
          <div className="flex flex-row justify-between items-center">
            <div className="text-[18px] text-gray-600">Lamaran Ditolak</div>
            
            <div className="p-2 bg-red-100 rounded-lg">
              <Image src="/icon/decline-icon.svg" alt="Briefcase Icon" width={24} height={24} className=" " />
            </div>
          </div>
          
        </div>
        <div className="bg-white h-fit rounded-xl border-gray-200 border-1 shadow-sm p-6 font-medium flex flex-col">
          <div className="text-6xl pb-6 font-semibold">29</div>
          <div className="flex flex-row justify-between items-center">
            <div className="text-[18px] text-gray-600">Lamaran Disimpan</div>
            
            <div className="p-2 bg-blue-100 rounded-lg">
              <Image src="/icon/saved-icon.svg" alt="Briefcase Icon" width={24} height={24} className=" " />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
