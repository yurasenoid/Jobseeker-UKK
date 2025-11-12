import React from "react";
import Navbar from "../../components/auth-page/navbar-section";

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 flex justify-center items-center">
        {children}
      </main>
    </div>
  );
}
