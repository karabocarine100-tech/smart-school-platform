// app/layout.js
// Root App Router layout (Server Component shell).
// Uses a reliable system font stack so the app builds cleanly offline too.

import { Suspense } from "react";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Smart School — Learning & National Exam Revision Platform",
  description:
    "Study school subjects, access learning materials and past papers, practise exam-style questions, take interactive quizzes, and track your academic progress.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900" suppressHydrationWarning>
        <AuthProvider>
          <Suspense fallback={<div className="h-16 border-b border-slate-200 bg-white" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
