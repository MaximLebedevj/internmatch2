// New pages/components for InternMatch
// Registration, Profile, VacancyView, ResumeView
// You can place these in separate files in your project.

"use client";
import React, { useState } from "react";

// ---------------- Registration Page ----------------
export function RegistrationPage({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  function submit(e) {
    e.preventDefault();
    onRegister?.({ email, password, name });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <form onSubmit={submit} className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Регистрация</h2>
        <label className="block text-sm mb-1">Имя</label>
        <input className="w-full border rounded-md px-3 py-2 mb-3" value={name} onChange={(e) => setName(e.target.value)} />

        <label className="block text-sm mb-1">Email</label>
        <input type="email" className="w-full border rounded-md px-3 py-2 mb-3" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="block text-sm mb-1">Пароль</label>
        <input type="password" className="w-full border rounded-md px-3 py-2 mb-4" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">Создать аккаунт</button>
      </form>
    </div>
  );
}

// ---------------- Profile Page ----------------
export function ProfilePage({ user, resume, onUpdateResume }) {
  const [text, setText] = useState(resume || "");

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Личный кабинет</h2>
      <div className="bg-white p-4 rounded-2xl shadow-sm mb-6">
        <h3 className="font-semibold">Профиль</h3>
        <p className="text-slate-600 mt-2">Имя: {user?.name}</p>
        <p className="text-slate-600">Email: {user?.email}</p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm">
        <h3 className="font-semibold mb-2">Моё резюме</h3>
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="w-full border rounded-md p-3 min-h-[200px]"></textarea>
        <button onClick={() => onUpdateResume?.(text)} className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-lg">Сохранить</button>
      </div>
    </div>
  );
}

// ---------------- Vacancy Page (Full view) ----------------
export function VacancyView({ job, onApply, onSave, saved }) {
  if (!job) return <div className="p-6 text-center">Вакансия не найдена</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold">{job.title}</h1>
            <p className="text-sm text-slate-500">{job.company} • {job.location} • {job.type}</p>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border rounded" onClick={() => onSave(job.id)}>{saved.includes(job.id) ? "Убрать" : "Сохранить"}</button>
            <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={() => onApply(job.id)}>Откликнуться</button>
          </div>
        </div>

        <h3 className="font-semibold mt-6">Описание</h3>
        <p className="text-slate-700 mt-2">{job.description}</p>

        <h3 className="font-semibold mt-6">Навыки</h3>
        <div className="flex gap-2 mt-2 flex-wrap">
          {job.skills.map((s) => (
            <span key={s} className="text-xs border px-2 py-1 rounded-md">{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------- Resume View (Public resume page) ----------------
export function ResumeView({ user, resume }) {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h1 className="text-2xl font-bold mb-2">Резюме: {user?.name}</h1>
        <p className="text-sm text-slate-500 mb-4">Email: {user?.email}</p>

        <h3 className="font-semibold mb-2">Обо мне</h3>
        <p className="whitespace-pre-line text-slate-700">{resume || "Пока пусто"}</p>
      </div>
    </div>
  );
}
