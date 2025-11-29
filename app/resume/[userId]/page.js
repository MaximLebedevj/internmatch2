"use client";
import { ResumeView } from "../../../components/InternmatchAddons";


export default function Page({ params }) {
const { userId } = params;


// В реальном проекте будет запрос к базе
const user = { name: "Student", email: "student@mail.com" };
const resume = "Навыки: React, JS\nОпыт: проекты";


return <ResumeView user={user} resume={resume} />;
}