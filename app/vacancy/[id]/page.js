"use client";
import { useParams } from "next/navigation";
import MOCK_JOBS from "../../../data/jobs";
import { VacancyView } from "../../../components/InternmatchAddons";
import { useState } from "react";


export default function Page() {
const { id } = useParams();
const job = MOCK_JOBS.find((j) => j.id === id);
const [saved, setSaved] = useState([]);


function handleSave(jobId) {
setSaved((p) => (p.includes(jobId) ? p.filter((x) => x !== jobId) : [...p, jobId]));
}


function handleApply(jobId) {
alert("Отклик отправлен!");
}


return (
<VacancyView
job={job}
saved={saved}
onSave={handleSave}
onApply={handleApply}
/>
);
}