"use client";

import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    // Redirect ke login
    router.push("/auth/login");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-2xl font-bold">Logout Page</h1>
      
    </div>
  );
}
