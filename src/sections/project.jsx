import { useState } from "react";
import ProjectSlider from "../components/projectSlider";
import { getProjectsByCategory } from "../constants";
import { motion } from "framer-motion";

const Projects = () => {
  const [category, setCategory] = useState("ai-generative-ai");

  const projectsInCategory = getProjectsByCategory(category);

  const activeClass = "bg-orange-500/20 text-orange-400 shadow-[0_0_30px_rgba(255,122,24,0.6)]";
  const inactiveClass = "bg-white/5 text-white/60";

  const tabs = [
    { id: "ai-generative-ai", label: "AI & Generative AI", title: "Filter to AI & Generative AI projects (RAG, LLMs, embeddings, vector search)" },
    { id: "ai-agents-automation", label: "AI Agents & Automation", title: "Filter to AI Agents & Intelligent Automation projects (OCR, workflow orchestration, business process automation)" },
    { id: "software-engineering", label: "Software Engineering", title: "Filter to Software Engineering projects (Full-stack, APIs, web development)" },
    { id: "data-science-ml", label: "ML & Data Science", title: "Filter to Machine Learning & Data Science projects (Deep learning, classification, predictive modelling)" },
    { id: "data-analytics-forecasting", label: "Analytics & Forecasting", title: "Filter to Analytics & Forecasting projects (Time-series, inventory optimization, statistical analysis)" },
  ];

  return (
    <div className="min-h-screen bg-black text-white py-20">
      {/* Tabs */}
      <div className="flex flex-col sm:flex-row justify-center gap-2 mb-16 sm:mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCategory(tab.id)}
            className={`flex-1 px-4 py-2.5 rounded-full font-semibold transition text-sm sm:px-6 sm:py-3 ${category === tab.id ? activeClass : inactiveClass}`}
            title={tab.title}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Slider */}
      <ProjectSlider projects={projectsInCategory} accent="rgba(255,122,24,0.6)" />
    </div>
  );
};

export default Projects;
