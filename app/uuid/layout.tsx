import Footer from "@/components/footer/footer";
import Header from "@/components/header/header";
import React from "react";

export default function UuidLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header />
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
