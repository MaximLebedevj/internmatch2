"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify({ email: user.email, name: user.name })
      );
      router.push("/");
    } else {
      alert("Неверный email или пароль");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="w-96 bg-white p-6 rounded-xl shadow-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-gray-900">Вход</h1>

        <label className="text-gray-900 font-semibold">Email</label>
        <input
          type="email"
          placeholder="Введите email"
          className="w-full p-2 mt-1 mb-4 border rounded
                     text-gray-900
                     placeholder:text-gray-500
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="text-gray-900 font-semibold">Пароль</label>
        <input
          type="password"
          placeholder="Введите пароль"
          className="w-full p-2 mt-1 mb-6 border rounded
                     text-gray-900
                     placeholder:text-gray-500
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Войти
        </button>
      </form>
    </div>
  );
}
