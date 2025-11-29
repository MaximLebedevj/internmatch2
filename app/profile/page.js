"use client";

import { useState, useEffect } from "react";

const ALL_SKILLS = [
  "CI/CD", "CSS", "Dart", "Django", "Docker", "Flutter",
  "HTML", "JavaScript", "Kubernetes", "Machine Learning",
  "PyTorch", "Python", "React", "SQL", "UI/UX"
];

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [resume, setResume] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);

  // Загружаем пользователя, резюме и навыки из localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (storedUser) setUser(storedUser);

    const storedResume = localStorage.getItem("resume") || "";
    setResume(storedResume);

    const storedSkills = JSON.parse(localStorage.getItem("skills")) || [];
    setSelectedSkills(storedSkills);
  }, []);

  const toggleSkill = (skill) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const saveProfile = () => {
    localStorage.setItem("resume", resume);
    localStorage.setItem("skills", JSON.stringify(selectedSkills));
    alert("Профиль сохранен!");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-900">
        <p>Пожалуйста, войдите, чтобы посмотреть профиль.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-slate-900">Личный кабинет</h2>

        {/* Профиль */}
        <div className="bg-white p-4 rounded-2xl shadow-md mb-6 border border-slate-200">
          <h3 className="font-semibold text-slate-900">Профиль</h3>
          <p className="text-slate-800 mt-2">Имя: {user.name}</p>
          <p className="text-slate-800">Email: {user.email}</p>
        </div>

        {/* Резюме */}
        <div className="bg-white p-4 rounded-2xl shadow-md mb-6 border border-slate-200">
          <h3 className="font-semibold mb-2 text-slate-900">Моё резюме</h3>
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            className="w-full border rounded-md p-3 min-h-[200px] text-slate-800"
            placeholder="Напишите здесь свое резюме..."
          />
        </div>

        {/* Навыки */}
        <div className="bg-white p-4 rounded-2xl shadow-md mb-6 border border-slate-200">
          <h3 className="font-semibold mb-2 text-slate-900">Мои навыки</h3>
          <div className="grid grid-cols-3 gap-2 max-w-md">
            {ALL_SKILLS.map(skill => (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1 text-sm border rounded-md font-medium ${
                  selectedSkills.includes(skill)
                    ? "bg-indigo-100 border-indigo-500 text-slate-900"
                    : "bg-white border-slate-300 text-slate-800 hover:bg-indigo-50"
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* Сохранить */}
        <button
          onClick={saveProfile}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Сохранить профиль
        </button>
      </div>
    </div>
  );
}
