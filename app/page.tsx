import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Landingpage() {
  return (
    <div className="w-full h-screen bg-zinc-50">
      <header className="fixed top-4 left-0 right-0 mx-96  bg-white rounded-full shadow-sm z-50">
        <div className="flex items-center justify-between p-4 px-6 pl-12">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-2xl font-bold hover:text-emerald-600 transition-all">Job.</span>
          </Link>
          <nav>
            <ul className="flex space-x-4 gap-3 text-sm">
              <li>
                <Link href="/" className="text-zinc-400 font-medium hover:text-zinc-950">
                  Job Listing
                </Link>
              </li>
              <li>
                <Link href="/" className="text-zinc-400 font-medium hover:text-zinc-950">
                  Company
                </Link>
              </li>
              <li>
                <Link href="/" className="text-zinc-400 font-medium hover:text-zinc-950">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/" className="text-zinc-400 font-medium hover:text-zinc-950">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-2 text-sm">
            <Link
              href="/login"
              className="px-5 py-2 rounded-full border-1 border-zinc-300  text-zinc-900 font-medium hover:bg-zinc-100 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2 rounded-full bg-zinc-950 text-white font-medium hover:bg-zinc-900 transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>
      <div className="h-screen flex items-center justify-center bg-zinc-50 relative">
        {/* Hero Content */}
        <div className="max-w-4xl text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-950 mb-6">
            Find the <span className="text-emerald-600">best job</span> for you with <span className="text-emerald-600">Job.</span>
          </h1>
          <p className="text-zinc-600 text-lg md:text-xl mb-8">
            Discover thousands of job listings, connect with top companies, and take the next step in your career today.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/jobs"
              className="px-8 py-3 bg-emerald-600 text-white font-medium rounded-full hover:bg-emerald-700 transition-all"
            >
              Browse Jobs
            </Link>
            <Link
              href="/register"
              className="px-8 py-3 border border-zinc-950 text-zinc-950 font-medium rounded-full hover:bg-zinc-100 transition-all"
            >
              See More
            </Link>
          </div>
        </div>  
      </div>

    </div>
  );
}
