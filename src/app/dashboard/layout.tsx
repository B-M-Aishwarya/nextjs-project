"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarData } from "@/lib/sidebarData";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
   const pathname = usePathname();
   
   const master = sidebarData.find((m) => m.title === "Master Data");
   
    return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white text-black p-6">
        <h2 className="text-lg font-bold mb-4">{master?.title}</h2>
        <ul className="space-y-2">
          {master?.subModules.map((sub) => (
            <li key={sub}>
              <Link
                href={`/dashboard/${sub}`}
                className={`block px-3 py-2 rounded hover:bg-gray-200 ${
                  pathname === `/dashboard/${sub}` ? "bg-gray" : ""
                }`}
              >
                {sub}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Right side content */}
      <main className="flex-1 p-6 bg-gray-100 overflow-x-auto">
        {children}
      </main>
    </div>
  );
}
