import { useState } from "react";
import ProjectSlider from "../components/projectSlider";
import { getProjectsByCategory } from "../constants";
import { motion } from "framer-motion";

const Projects = () => {
  const [category, setCategory] = useState("ai-generative-ai");

  const projectsInCategory = getProjectsByCategory(category);

  const tabs = [
    {
      id: "ai-generative-ai",
      label: "AI & Generative AI",
      title: "Filter to AI & Generative AI projects (RAG, LLMs, embeddings, vector search)",
      activeClass: "bg-violet-500/20 text-violet-400 shadow-[0_0_30px_rgba(168,85,247,0.7)]",
      accent: "rgba(168,85,247,0.7)",
    },
    {
      id: "ai-agents-automation",
      label: "AI Agents & Automation",
      title: "Filter to AI Agents & Intelligent Automation projects (OCR, workflow orchestration, business process automation)",
      activeClass: "bg-orange-500/20 text-orange-400 shadow-[0_0_30px_rgba(249,115,22,0.7)]",
      accent: "rgba(249,115,22,0.7)",
    },
    {
      id: "software-engineering",
      label: "Software Engineering",
      title: "Filter to Software Engineering projects (Full-stack, APIs, web development)",
      activeClass: "bg-cyan-500/20 text-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.7)]",
      accent: "rgba(6,182,212,0.7)",
    },
    {
      id: "data-science-ml",
      label: "ML & Data Science",
      title: "Filter to Machine Learning & Data Science projects (Deep learning, classification, predictive modelling)",
      activeClass: "bg-blue-500/20 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.7)]",
      accent: "rgba(59,130,246,0.7)",
    },
    {
      id: "data-analytics-forecasting",
      label: "Analytics & Forecasting",
      title: "Filter to Analytics & Forecasting projects (Time-series, inventory optimization, statistical analysis)",
      activeClass: "bg-emerald-500/20 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.7)]",
      accent: "rgba(16,185,129,0.7)",
    },
  ];

  const activeTab = tabs.find((t) => t.id === category);

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="w-[95%] max-w-screen-2xl mx-auto flex flex-col gap-8">
        {/* Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              className={`flex-1 px-4 py-2.5 rounded-full font-semibold transition text-sm sm:px-6 sm:py-3 ${
                category === tab.id ? tab.activeClass : "bg-white/5 text-white/60"
              }`}
              title={tab.title}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Slider */}
        <ProjectSlider projects={projectsInCategory} accent={activeTab?.accent} />
      </div>
    </div>
  );
};

export default Projects;
