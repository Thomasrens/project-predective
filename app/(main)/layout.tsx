"use client";

import React from "react"
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProtectedRoute } from "@/components/protected-route";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}
