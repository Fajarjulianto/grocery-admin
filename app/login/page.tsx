import React, { JSX } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import LoginForm from "@/components/login/LoginForm";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default async function HomePage(): Promise<JSX.Element> {
  return (
    <div
      className={`w-full ${inter.className} flex justify-center bg-gray-900`}
    >
      <main className="flex flex-col items-center justify-center min-h-screen p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-100 mb-2">Grocery Admin</h1>
        <p className="text-gray-400 mb-6">
          Log in to continue to your dashboard.
        </p>

        <div className="w-full bg-gray-800 p-8 rounded-xl shadow-2xl space-y-4">
          <LoginForm />
          <p className="text-center text-sm text-gray-400 pt-4">
            Didn't have an account?
            <Link
              href="/signup"
              className="text-green-500 font-medium hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
