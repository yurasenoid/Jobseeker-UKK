"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"
import Link from "next/link"

type MenuItem = {
  label: string
  href: string
  iconActive: string
  iconInactive: string
}

export default function SidebarUser() {
  const pathname = usePathname()

  const menuItems: MenuItem[] = [
    {
      label: "Beranda",
      href: "/company/dashboard",
      iconActive: "/icon/home-icon-blue.svg",
      iconInactive: "/icon/home-icon.svg",
    },
    {
      label: "Manajemen Lowongan",
      href: "/company/find-job",
      iconActive: "/icon/search-icon-blue.svg",
      iconInactive: "/icon/search-icon.svg",
    },
    {
      label: "Lamaran Saya",
      href: "/company/application",
      iconActive: "/icon/application-icon-blue.svg",
      iconInactive: "/icon/application-icon.svg",
    },
    {
      label: "Disimpan",
      href: "/company/saved",
      iconActive: "/icon/save-icon-blue.svg",
      iconInactive: "/icon/save-icon.svg",
    },
  ]

  const accountItems: MenuItem[] = [
    {
      label: "Profil Saya",
      href: "/company/profile",
      iconActive: "/icon/profile-icon-blue.svg",
      iconInactive: "/icon/profile-icon.svg",
    },
    {
      label: "Pengaturan",
      href: "/company/settings",
      iconActive: "/icon/setting-icon-blue.svg",
      iconInactive: "/icon/setting-icon.svg",
    },
  ]

  const renderMenu = (items: MenuItem[]) =>
    items.map((item) => {
      const isActive = pathname === item.href
      return (
        <Link key={item.href} href={item.href}>
          <div
            className={`p-3 rounded-lg flex flex-row gap-4 items-center cursor-pointer transition-all duration-150 ${
              isActive ? "bg-blue-50" : "hover:bg-blue-50"
            }`}
          >
            <Image
              src={isActive ? item.iconActive : item.iconInactive}
              alt={item.label}
              width={24}
              height={24}
            />
            <p
              className={`font-medium text-[16px] ${
                isActive ? "text-blue-600" : "text-gray-600"
              }`}
            >
              {item.label}
            </p>
          </div>
        </Link>
      )
    })

  return (
    <div className="mx-6 pt-3">
      {/* Logo */}
      <div className="m-4 mb-12 flex justify-center">
        <Image
          src="/logo.svg"
          alt="Profile"
          width={148}
          height={148}
          className="cursor-pointer"
        />
      </div>

      {/* Sidebar menu */}
      <div className="p-2 bg-white rounded-xl border border-gray-200 shadow-md w-64 h-fit sticky top-0 flex flex-col">
        <div className="flex flex-col">
          <p className="px-3 pt-3 pb-1 text-[12px] font-medium text-gray-600">
            MENU UTAMA
          </p>
          {renderMenu(menuItems)}
        </div>

        <div className="flex flex-col mt-4">
          <p className="px-3 pt-3 pb-1 text-[12px] font-medium text-gray-600">
            PENGATURAN AKUN
          </p>
          {renderMenu(accountItems)}
        </div>
      </div>
    </div>
  )
}
