"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    setCurrentUser(user);
  }, []);

  return (
    <header className="bg-white shadow-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">InternMatch</h1>
          <p className="text-sm text-slate-500 mt-1">
            Платформа поиска стажировок и part-time вакансий для студентов
          </p>
        </div>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <>
              <span className="text-sm text-slate-800">
                Привет, {currentUser.name}
              </span>

              <Link
                href="/profile"
                className="px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Личный кабинет
              </Link>

              <button
                onClick={() => {
                  localStorage.removeItem("currentUser");
                  setCurrentUser(null);
                  window.location.reload(); // чтобы обновить UI
                }}
                className="px-3 py-1 rounded-lg border text-sm hover:bg-slate-100"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-1 rounded-lg text-sm bg-white border hover:bg-slate-50"
              >
                Вход
              </Link>

              <Link
                href="/register"
                className="px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
