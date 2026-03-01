"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const res = await api.register({ name, email, password });

    if (res.user) {
      alert("Registered successfully!");
      router.push("/login");
    } else {
      alert(res.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50">
      <div className="bg-white shadow-lg rounded-xl p-8 w-96">
        <h2 className="text-2xl font-bold text-emerald-600 mb-6 text-center">
          Register
        </h2>

        <input
          className="w-full border border-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 p-3 rounded-lg mb-4 text-gray-800"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full border border-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 p-3 rounded-lg mb-4 text-gray-800"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border border-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 p-3 rounded-lg mb-4 text-gray-800"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
        >
          Register
        </button>

        <p className="mt-4 text-sm text-center text-gray-700">
          Already have an account?{" "}
          <span
            className="text-emerald-600 cursor-pointer font-medium"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}