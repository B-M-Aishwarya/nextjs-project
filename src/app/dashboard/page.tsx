"use client";

export default function DashboardPage({ children }: { children?: React.ReactNode }) {

  return (
    <div className="flex min-h-screen">

      {/* Content Area */}
      <main className="flex-1 p-6 bg-gray-100 overflow-x-auto">
        {children}
      </main>
    </div>
  );
}
