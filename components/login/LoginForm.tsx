"use client";

import React, { JSX } from "react";
import { useRouter } from "next/navigation";
// import ProductAPI from "@/lib/api"; // Asumsi ini ada

type Message = {
  text: string;
  type: string;
};

export default function LoginForm(): JSX.Element {
  const router = useRouter();
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [message, setMessage] = React.useState<Message>({ text: "", type: "" });
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setMessage({ text: "Email and password are required.", type: "error" });
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setMessage({ text: "Login success!", type: "success" });
      router.push("/");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      <input
        type="email"
        placeholder="Email"
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-500"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={isLoading}
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-500"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        disabled={isLoading}
      />

      {message.text && (
        <div
          className={`text-sm ${
            message.type === "success" ? "text-green-400" : "text-red-400"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="flex justify-end text-sm">
        <a
          href="/forgot-password"
          className="text-gray-400 hover:text-green-400 transition-colors"
        >
          Forgot Password?
        </a>
      </div>
      <button
        type="submit"
        className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
        disabled={isLoading}
      >
        {isLoading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
