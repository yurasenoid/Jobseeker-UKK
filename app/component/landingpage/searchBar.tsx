import Image from "next/image"

export default function SearchBar() {
    return (
        <div className="w-full p-3 rounded-full bg-blue-100 flex flex-row items-center gap-2">
            <div className="py-2 px-5 flex flex-row gap-4 bg-white rounded-full w-full border-blue-300">
                <Image src="/icon/search-icon.svg" alt="Search Icon" width={24} height={24} className=""/>
                <div className="">
                    <p className="text-[14px]">Nama</p>
                    <input type="text" placeholder="Job Title, Keywords, or Company" className="text-[16px] text-gray-500 focus:text-gray-500 w-128 focus:outline-none"/>
                </div>
            </div>
            <div className="py-2 px-5 flex flex-row gap-4 bg-white rounded-full w-fit">
                <Image src="/icon/location-icon.svg" alt="Search Icon" width={24} height={24} className=""/>
                <div className="">
                    <p className="text-[14px] text-gray-800">Lokasi</p>
                    <input type="text" placeholder="Masukkan Lokasimu" className="text-[16px] text-gray-500 focus:text-gray-500 w-max focus:outline-none"/>
                </div>
            </div>
            <div className="py-2 px-5 pr-16 flex flex-row gap-4 bg-white rounded-full w-fit">
                <Image src="/icon/koper-icon.svg" alt="Search Icon" width={24} height={24} className=""/>
                <div className="">
                    <p className="text-[14px]">Tipe Kerja</p>
                    <input type="text" placeholder="Pilih Tipe Kerja" className="text-[16px] text-gray-500 focus:text-gray-500 w-32 focus:outline-none"/>
                </div>
                <Image src="/icon/arrow-down.svg" alt="Close Icon" width={24} height={24} className=""/>
            </div>
            <button className="py-4 px-14 bg-blue-600 text-white font-medium rounded-full cursor-pointer">Cari</button>
        </div>
    )
}