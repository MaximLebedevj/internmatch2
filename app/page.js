"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";

// MOCK JOBS
const MOCK_JOBS = [
  {
    id: "j1",
    title: "Frontend Intern (React)",
    company: "Photon Labs",
    location: "Helsinki, FI",
    remote: false,
    skills: ["React", "JavaScript", "HTML", "CSS"],
    type: "Part-time",
    description:
      "Работа с компонентами интерфейса, взаимодействие с REST API, участие в планировании спринтов.",
  },
  {
    id: "j2",
    title: "Backend Intern (Python)",
    company: "DataForge",
    location: "Remote",
    remote: true,
    skills: ["Python", "Django", "SQL"],
    type: "Internship",
    description:
      "Поддержка бэкенд-сервисов, написание тестов, оптимизация запросов к БД.",
  },
  {
    id: "j3",
    title: "Machine Learning Assistant",
    company: "NeuroGrid",
    location: "Tallinn, EE",
    remote: false,
    skills: ["Python", "PyTorch", "Machine Learning"],
    type: "Part-time",
    description:
      "Подготовка данных, обучение моделей, анализ результатов и визуализация.",
  },
  {
    id: "j4",
    title: "Mobile Developer Intern (Flutter)",
    company: "AppWave",
    location: "Remote",
    remote: true,
    skills: ["Dart", "Flutter", "UI/UX"],
    type: "Internship",
    description: "Разработка мобильных экранов и интеграция с бекендом.",
  },
  {
    id: "j5",
    title: "DevOps Part-time",
    company: "CloudFrame",
    location: "Riga, LV",
    remote: false,
    skills: ["Docker", "Kubernetes", "CI/CD"],
    type: "Part-time",
    description:
      "Автоматизация деплоя, мониторинг, участие в on-call расписании.",
  },
];

const ALL_SKILLS = Array.from(new Set(MOCK_JOBS.flatMap((j) => j.skills))).sort();

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [locationFilter, setLocationFilter] = useState("");
  const [formatFilter, setFormatFilter] = useState("any");
  const [typeFilter, setTypeFilter] = useState("any");
  const [sortBy, setSortBy] = useState("relevance");

  const [selectedJob, setSelectedJob] = useState(null);
  const [appliedMap, setAppliedMap] = useState({});
  const [saved, setSaved] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    setCurrentUser(user);
  }, []);

  const filtered = useMemo(() => {
    return MOCK_JOBS.filter((job) => {
      if (query) {
        const q = query.toLowerCase();
        const inText =
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q) ||
          job.description.toLowerCase().includes(q);
        if (!inText) return false;
      }

      if (selectedSkills.length > 0) {
        const hasSkill = job.skills.some((s) => selectedSkills.includes(s));
        if (!hasSkill) return false;
      }

      if (locationFilter) {
        if (!job.location.toLowerCase().includes(locationFilter.toLowerCase()))
          return false;
      }

      if (formatFilter === "remote" && !job.remote) return false;
      if (formatFilter === "onsite" && job.remote) return false;

      if (typeFilter !== "any" && job.type !== typeFilter) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "relevance") return 0;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "company") return a.company.localeCompare(b.company);
      return 0;
    });
  }, [query, selectedSkills, locationFilter, formatFilter, typeFilter, sortBy]);

  function toggleSkill(skill) {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  }

  function toggleSave(jobId) {
    setSaved((prev) =>
      prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId]
    );
  }

  function apply(jobId) {
    setAppliedMap((m) => ({
      ...m,
      [jobId]: { status: "applied", note: "Ожидание отклика" },
    }));
  }

  function addNote(jobId, note) {
    setAppliedMap((m) => ({
      ...m,
      [jobId]: { ...(m[jobId] || {}), note },
    }));
  }

  function matchMySkills() {
    const mySkills = JSON.parse(localStorage.getItem("skills")) || [];
    setSelectedSkills(mySkills);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">InternMatch</h1>
          <p className="text-sm text-slate-500">
            Платформа поиска стажировок и part-time вакансий для студентов
          </p>
        </div>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <>
              <span className="text-sm">Привет, {currentUser.name}</span>
              <Link
                href="/profile"
                className="px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white"
              >
                Личный кабинет
              </Link>
              <button
                onClick={() => {
                  localStorage.removeItem("currentUser");
                  setCurrentUser(null);
                }}
                className="px-3 py-1 rounded-lg border text-sm"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-1 rounded-lg text-sm bg-white border"
              >
                Вход
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white"
              >
                Регистрация
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto grid grid-cols-12 gap-6">
        {/* Left Filters */}
        <aside className="col-span-3 bg-white p-4 rounded-2xl shadow-sm sticky top-6 h-fit">
          <h3 className="font-semibold mb-2">Фильтры</h3>

          <label className="block text-xs text-slate-500 mb-1">Поиск</label>
          <input
            className="w-full border rounded-md px-3 py-2 mb-3"
            placeholder="React, Python, ML..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <label className="block text-xs text-slate-500 mb-1">Локация</label>
          <input
            className="w-full border rounded-md px-3 py-2 mb-3"
            placeholder="Helsinki, Remote, Tallinn..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          />

          <label className="block text-xs text-slate-500 mb-1">Формат</label>
          <div className="flex gap-2 mb-3">
            <button
              className={`px-2 py-1 rounded-md text-sm border ${
                formatFilter === "any" ? "bg-indigo-50" : "bg-white"
              }`}
              onClick={() => setFormatFilter("any")}
            >
              Любой
            </button>

            <button
              className={`px-2 py-1 rounded-md text-sm border ${
                formatFilter === "remote" ? "bg-indigo-50" : "bg-white"
              }`}
              onClick={() => setFormatFilter("remote")}
            >
              Удалённо
            </button>

            <button
              className={`px-2 py-1 rounded-md text-sm border ${
                formatFilter === "onsite" ? "bg-indigo-50" : "bg-white"
              }`}
              onClick={() => setFormatFilter("onsite")}
            >
              Офис
            </button>
          </div>

          <label className="block text-xs text-slate-500 mb-1">Тип</label>
          <select
            className="w-full border rounded-md px-3 py-2 mb-3"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="any">Любой</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
          </select>

          <label className="block text-xs text-slate-500 mb-1">Навыки (OR)</label>
          <div className="grid grid-cols-2 gap-2 mb-3 max-h-40 overflow-auto">
            {ALL_SKILLS.map((s) => (
              <button
                key={s}
                onClick={() => toggleSkill(s)}
                className={`text-sm px-2 py-1 rounded-md border ${
                  selectedSkills.includes(s) ? "bg-indigo-50" : "bg-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            onClick={matchMySkills}
            className="w-full py-2 mt-2 bg-indigo-600 text-white rounded-lg text-sm"
          >
            Подобрать вакансии для меня
          </button>

          <label className="block text-xs text-slate-500 mb-1 mt-3">
            Сортировать
          </label>
          <select
            className="w-full border rounded-md px-3 py-2"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="relevance">Релевантность</option>
            <option value="title">Название</option>
            <option value="company">Компания</option>
          </select>
        </aside>

        {/* Center */}
        <section className="col-span-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Вакансии — {filtered.length}</h2>
            <div className="text-sm text-slate-500">
              Показаны: {filtered.length} из {MOCK_JOBS.length}
            </div>
          </div>

          <div className="space-y-4">
            {filtered.map((job) => (
              <article
                key={job.id}
                className="bg-white p-4 rounded-2xl shadow-sm flex gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{job.title}</h3>
                      <div className="text-sm text-slate-500">
                        {job.company} • {job.location} • {job.type}
                      </div>
                    </div>

                    <div className="flex gap-2 items-center">
                      <button
                        className="px-3 py-1 rounded-lg border text-sm"
                        onClick={() => setSelectedJob(job)}
                      >
                        Подробнее
                      </button>

                      <button
                        className={`px-3 py-1 rounded-lg text-sm border ${
                          saved.includes(job.id)
                            ? "bg-yellow-50"
                            : "bg-white"
                        }`}
                        onClick={() => toggleSave(job.id)}
                      >
                        {saved.includes(job.id)
                          ? "Сохранено"
                          : "Сохранить"}
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 line-clamp-3">
                    {job.description}
                  </p>

                  <div className="mt-3 flex gap-2 flex-wrap">
                    {job.skills.map((sk) => (
                      <span
                        key={sk}
                        className="text-xs border px-2 py-1 rounded-md"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <button
                      className="text-sm px-3 py-1 rounded-lg bg-indigo-600 text-white"
                      onClick={() => apply(job.id)}
                    >
                      Откликнуться
                    </button>

                    {appliedMap[job.id] && (
                      <div className="text-sm text-slate-600">
                        Статус:{" "}
                        <span className="font-medium">
                          {appliedMap[job.id].status}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {filtered.length === 0 && (
              <div className="bg-white p-6 rounded-2xl text-center text-slate-600">
                Ничего не найдено. Попробуйте убрать фильтры или изменить запрос.
              </div>
            )}
          </div>
        </section>

        {/* Right */}
        <aside className="col-span-3">
          {/* Мои отклики */}
          <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
            <h3 className="font-semibold">Мои отклики</h3>

            <div className="mt-3 space-y-2">
              {Object.keys(appliedMap).length === 0 && (
                <div className="text-sm text-slate-500">
                  Нет откликов — откликайтесь и отслеживайте статус здесь.
                </div>
              )}

              {Object.entries(appliedMap).map(([jobId, info]) => {
                const job = MOCK_JOBS.find((j) => j.id === jobId);
                return (
                  <div key={jobId} className="border rounded-md p-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">{job?.title}</div>
                        <div className="text-xs text-slate-500">
                          {job?.company}
                        </div>
                      </div>
                      <div className="text-xs">{info.status}</div>
                    </div>

                    <div className="mt-2 text-xs text-slate-600">
                      {info.note}
                    </div>

                    <div className="mt-2 flex gap-2">
                      <button
                        className="text-xs px-2 py-1 border rounded"
                        onClick={() =>
                          addNote(
                            jobId,
                            prompt(
                              "Добавить заметку (заменит старую):",
                              info.note
                            ) || info.note
                          )
                        }
                      >
                        Редактировать заметку
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Сохранённые */}
          <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
            <h3 className="font-semibold">Сохранённые</h3>

            <div className="mt-3 space-y-2">
              {saved.length === 0 && (
                <div className="text-sm text-slate-500">
                  Пока нет. Нажмите «Сохранить» у вакансии.
                </div>
              )}

              {saved.map((id) => {
                const job = MOCK_JOBS.find((j) => j.id === id);
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between"
                  >
                    <div className="text-sm">{job?.title}</div>

                    <button
                      className="text-xs px-2 py-1 border rounded"
                      onClick={() => toggleSave(id)}
                    >
                      Убрать
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Советы */}
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h3 className="font-semibold">Советы по резюме</h3>

            <ol className="mt-3 text-sm text-slate-600 list-decimal ml-5 space-y-2">
              <li>Коротко: одна страница для стажировок — нормально.</li>
              <li>Подчеркните проекты: GitHub, ссылки на демо и результаты.</li>
              <li>
                Навыки выделяйте отдельным списком (hard skills + инструменты).
              </li>
              <li>
                Адаптируйте резюме под вакансию — укажите релевантные
                технологии.
              </li>
              <li>
                Проверьте формат и орфографию — попросите коллегу прочитать.
              </li>
            </ol>
          </div>
        </aside>
      </main>



      {/* Job detail modal */}
{selectedJob && (
  <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50">
    <div className="w-full max-w-3xl bg-white rounded-2xl p-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-semibold">{selectedJob.title}</h3>
          <div className="text-sm text-slate-500">
            {selectedJob.company} • {selectedJob.location}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            className="px-3 py-1 border rounded"
            onClick={() => toggleSave(selectedJob.id)}
          >
            {saved.includes(selectedJob.id) ? "Убрать" : "Сохранить"}
          </button>

          <button
            className="px-3 py-1 bg-indigo-600 text-white rounded"
            onClick={() => apply(selectedJob.id)}
          >
            Откликнуться
          </button>

          <button
            className="px-3 py-1 border rounded"
            onClick={() => setSelectedJob(null)}
          >
            Закрыть
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <h4 className="font-medium">Описание</h4>
          <p className="text-sm text-slate-600 mt-2">{selectedJob.description}</p>

          <h4 className="font-medium mt-3">Навыки</h4>
          <div className="mt-2 flex gap-2 flex-wrap">
            {selectedJob.skills.map((sk) => (
              <span key={sk} className="text-xs border px-2 py-1 rounded-md">
                {sk}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium">Как подготовиться</h4>
          <ul className="mt-2 text-sm text-slate-600 list-disc ml-5 space-y-2">
            <li>Подготовьте примеры кода из GitHub.</li>
            <li>Короткая презентация проекта (1–2 слайда).</li>
            <li>Будьте готовы отвечать про архитектурные решения.</li>
          </ul>

          <h4 className="font-medium mt-3">Контакты</h4>
          <div className="text-sm text-slate-600 mt-2">
            Через форму на сайте компании или email в описании вакансии.
          </div>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
