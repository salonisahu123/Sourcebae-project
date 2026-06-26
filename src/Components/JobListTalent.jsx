
import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";

const jobs = [
  {
    title: "Hindi Voice Recording – Remote",
    location: "Remote · 0–100 yrs",
    skills: ["Communication", "Clear Pronunciation", "Language Proficiency"],
    date: "1 Apr, 2026",
    isNew: true,
  },
  {
    title: "Punjabi Voice Recording – Remote",
    location: "Remote · 0–100 yrs",
    skills: ["Communication", "Speaking Skills", "Language Proficiency"],
    date: "2 Apr, 2026",
    isNew: true,
  },
  {
    title: "Malayalam Voice Recording – Remote",
    location: "Remote · 0-10 yrs",
    skills: ["Communication", "Clear Pronunciation & Speaking Skills", "Language Proficiency"],
    date: " 2 Apr, 2026",
    isNew: true,
  },
  
   {
    title: "Kannada Voice Recording – Remote",
    location: "Remote · 0-10 yrs",
    skills: ["Communication", "Clear Pronunciation & Speaking Skills", "Language Proficiency"],
    date: " 2 Apr, 2026",
    isNew: true,
  }, {
    title: "Bengali Voice Recording – Remote",
    location: "Remote · 0-10 yrs",
    skills: ["Communication", "Clear Pronunciation & Speaking Skills", "Language Proficiency"],
    date: " 2 Apr, 2026",
    isNew: true,
  }, {
    title: "Telugu Voice Recording – Remote",
    location: "Remote · 0-10 yrs",
    skills: ["Communication", "Clear Pronunciation & Speaking Skills", "Language Proficiency"],
    date: " 2 Apr, 2026",
    isNew: false,
  }, {
    title: "Hindi Voice Recording – Remote",
    location: "Remote · 0-10 yrs",
    skills: ["Communication", "Clear Pronunciation & Speaking Skills", "Language Proficiency"],
    date: " 1 Apr, 2026",
    isNew: false,
  }, {
    title: "Tamil Voice Recording – Remote",
    location: "Remote · 1-15 yrs",
    skills: ["Communication", "Clear Pronunciation & Speaking Skills", "Language Proficiency"],
    date: " 31 Apr, 2026",
    isNew: true,
  }, {
    title: "Gujarati Voice Recording – Remote",
    location: "Remote · 0-10  yrs",
    skills: ["Gujarati Language Proficiency","Clear Pronunciation & Speaking Skills","Basic Audio Recording Ability"],
    date: "30 Mar 2026",
    // i// const jobs = [sNew: true,
  }, {
    title: "Marathi Voice Recording – Remote",
    location: "Remote · 0-10  yrs",
    skills: ["Communication", "SME", "Speaking Skills"],
    date: "28 Mar 2026",
    isNew: true,
  }, {
    title: "Public Health & Clinical Research Professional — Evidence-Based AI Evaluator",
    location: "Remote · 1-7 yrs",
    skills: ["AI/ML","LLM","Research & Analysis"],
    date: "26 mar 2028",
    isNew: true,
  },
  {
    title: "Public Health & Clinical Research Professional — Evidence-Based AI Evaluator",
    location: "Remote · 1–7 yrs",
    skills: ["AI/ML", "LLM", "Research & Analysis"],
    date: "26 Mar, 2026",
    isNew: true,
  },
  {
    title: "Medical Lab Technician — Diagnostic Data Annotator & Lab AI Evaluator",
    location: "Remote · 0–5 yrs",
    skills: ["AI/ML", "LLM", "Medical coding (MedDRA)"],
    date: "26 Mar, 2026",
    isNew: true,
  },
  {
    title: "Medical Doctor (MBBS) — Clinical Reasoning AI Specialist & Red-Team Lead",
    location: "Remote · 0–7 yrs",
    skills: ["LLM", "Health data standards", "Medical & Health Services"],
    date: "26 Mar, 2026",
    isNew: false,
  },
  {
    title: "Registered Nurse — Patient Care AI Evaluator & Clinical Annotator",
    location: "Remote · 0–5 yrs",
    skills: ["AI/ML", "LLM", "Registered Nurses"],
    date: "26 Mar, 2026",
    isNew: true,
  },
  {
    title: "Pharmacist — Medical AI Trainer & Drug Safety Evaluator",
    location: "Remote · 0–5 yrs",
    skills: ["AI/ML", "LLM", "Pharmacists"],
    date: "26 Mar, 2026",
    isNew: true,
  },
  {
    title: "Legal AI Quality Analyst — Safety, Compliance & Red-Teaming",
    location: "Remote",
    skills: ["LLM", "Legal research", "Lawyers"],
    date: "26 Mar, 2026",
    isNew: false,
  },
  {
    title: "Contract Review & Extraction Analyst — AI Data Operations",
    location: "Remote",
    skills: ["LLM", "Legal research", "Legal research methodology"],
    date: "26 Mar, 2026",
    isNew: true,
  },
  {
    title: "Legal Research Analyst — AI Training & Evaluation",
    location: "Remote · 0–3 yrs",
    skills: ["AI/ML", "LLM", "Legal research"],
    date: "26 Mar, 2026",
    isNew: false,
  },
  {
    title: "Behavioral Science & Psychology Consultant – AI Safety",
    location: "Remote · 2–8 yrs",
    skills: ["AI/ML", "RLHF", "Data Annotator"],
    date: "23 Mar, 2026",
    isNew: true,
  },
  {
    title: "Healthcare Administrative Coordinator – AI Support",
    location: "Remote · 4–10 yrs",
    skills: ["AI/ML", "RLHF", "Data Annotator"],
    date: "23 Mar, 2026",
    isNew: false,
  },
  {
    title: "Biomedical Research Consultant (MPH/PhD/PharmD/MD)",
    location: "Remote · 4–10 yrs",
    skills: ["AI/ML", "RLHF", "Data Annotator"],
    date: "23 Mar, 2026",
    isNew: false,
  },
  {
    title: "Bioinformatics Scientist (PhD) – AI Benchmark Designer",
    location: "Remote · 3–8 yrs",
    skills: ["AI/ML", "RLHF", "Data Annotator"],
    date: "23 Mar, 2026",
    isNew: false,
  },
  {
    title: "Clinical Nursing Advisor – AI Healthcare Applications",
    location: "Remote · 3–8 yrs",
    skills: ["AI/ML", "RLHF", "Data Annotator"],
    date: "23 Mar, 2026",
    isNew: false,
  },
  {
    title: "Nurse Practitioner – AI Training Data Architect (Nursing & Patient Care)",
    location: "Remote · 4–8 yrs",
    skills: ["AI/ML", "RLHF", "Data Annotator"],
    date: "23 Mar, 2026",
    isNew: false,
  },
  {
    title: "Registered Nurse – Nursing & Patient Care",
    location: "Remote · 4–7 yrs",
    skills: ["AI/ML", "RLHF", "Data Annotator"],
    date: "23 Mar, 2026",
    isNew: false,
  },
];
const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-2xl mb-2  shadow-md p-5 hover:shadow-lg transition cursor-pointer border border-transparent hover:border-purple-500">
      <div className="flex justify-between items-start gap-4">
        <div className="flex gap-2">
          <h3 className="text-lg font-semibold text-gray-800">
            {job.title}
          </h3>

          {job.isNew && (
            <span className="text-xs h-fit font-semibold text-purple-600 bg-purple-100 px-2 py-0.5 rounded">
              NEW
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-2">{job.location}</p>

      <div className="flex flex-wrap gap-2 font-semibold mt-3">
        {job.skills.map((skill, index) => (
          <span
            key={index}
            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center mt-4">
        <span className="text-xs text-gray-400">{job.date}</span>

        <button className="text-blue-500 font-bold text-xs px-4 py-1.5 rounded-lg">
          Apply Now
        </button>
      </div>
    </div>
  );
};

const JobListTalent = () => {
  const [search, setSearch] = useState("");
  const [finalSearch, setFinalSearch] = useState("");

  // ✅ Filter only on search click
  const filteredJobs = finalSearch
    ? jobs.filter((job) =>
        job.title.toLowerCase().includes(finalSearch.toLowerCase())
      )
    : jobs;

  return (
    <div className="px-4 md:px-8 lg:px-10 py-10">

      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        
        <div className="w-full bg-gray-50 shadow-sm flex items-center gap-2 rounded-xl px-4 py-2">
          <FiSearch className="text-gray-500" />
          
          <input
            type="text"
            placeholder="Search by role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setFinalSearch(search);
              }
            }}
            className="w-full bg-transparent focus:outline-none"
          />
        </div>

        <button
          onClick={() => setFinalSearch(search)}
          className="bg-gradient-to-r from-[#f19caa] to-[#9c2ee4] text-white px-10 py-2 text-xl rounded-lg"
        >
          Search
        </button>
      </div>

      {/* Header */}
      <h2 className="text-xl text-gray-700 font-semibold mb-2">
        Showing {filteredJobs.length} Jobs
      </h2>

      {/* ✅ Search Chip + Clear All */}
      {finalSearch && (
        <div className="flex items-center gap-3 mb-4">
          
          {/* Chip */}
          <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
            {finalSearch}
            <button
              onClick={() => {
                setFinalSearch("");
                setSearch("");
              }}
              className="text-gray-500 hover:text-black"
            >
              ×
            </button>
          </span>

          {/* Clear All */}
          <button
            onClick={() => {
              setFinalSearch("");
              setSearch("");
            }}
            className="text-purple-600 text-sm font-medium hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Jobs */}
      {filteredJobs.length === 0 ? (
        <p className="text-gray-500">No jobs found</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job, index) => (
            <JobCard key={index} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default JobListTalent;