'use client'
import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="w-full px-64 py-5 flex flex-row justify-between items-center fixed top-0 z-50 bg-white">
            <Link href="/">
                <Image src="/logo.svg" alt="Logo Hebbin" width={148} height={55} className="cursor-pointer" />
            </Link>

            <div className="flex gap-12 flex-row">
                <ul className="flex flex-row gap-6 text-gray-500 items-center">
                    <li className="text-base text-blue-600 hover:text-blue-500 transition-all duration-150">
                        <Link href="/">Beranda</Link>
                    </li>
                    <li className="text-base hover:text-blue-700 transition-all duration-150">
                        <Link href="#">Pekerjaan</Link>
                    </li>
                    <li className="text-base hover:text-blue-700 transition-all duration-150">
                        <Link href="#">Perusahaan</Link>
                    </li>
                </ul>

                <div className="flex gap-4 items-center">
                    <Link href="/auth/login/societies" className="py-2.5 px-7 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-all duration-150">
                        Masuk
                    </Link>
                    <Link href="/auth/register/societies" className="py-2.5 px-7 bg-blue-100 text-blue-600 font-medium rounded-full hover:bg-blue-200 transition-all duration-150">
                        Daftar
                    </Link>
                </div>
            </div>
        </nav>
    )
}
