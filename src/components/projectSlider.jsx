import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProjectSlider = ({ projects, accent }) => {
  const [index, setIndex] = useState(0);
  const effectiveProjects = projects || [];

  const paginate = (dir) => {
    setIndex((prev) => {
      if (effectiveProjects.length === 0) return 0;
      return (prev + dir + effectiveProjects.length) % effectiveProjects.length;
    });
  };

  if (effectiveProjects.length === 0) {
    return (
      <div className="w-full max-w-6xl mx-auto rounded-3xl p-6 bg-gray-900 text-white/60">
        <p className="text-center text-sm">No projects to display</p>
      </div>
    );
  }

  const safeIndex = Math.max(0, Math.min(index, effectiveProjects.length - 1));
  const currentProject = effectiveProjects[safeIndex];

  const statusColor = {
    completed: "text-green-400 bg-green-400/10 border-green-400/30",
    implemented: "text-blue-400 bg-blue-400/10 border-blue-400/30",
    "design-stage": "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
          className={`w-full rounded-3xl p-6 sm:p-8 md:p-10
            bg-gradient-to-br ${currentProject.background}
            backdrop-blur-xl border border-white/10
            shadow-[0_40px_120px_rgba(0,0,0,0.6)]`}
        >
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 items-start">
            {/* LEFT — meta panel */}
            <div className="flex flex-col gap-5">
              {/* Project number */}
              <div
                className="text-7xl font-black leading-none select-none"
                style={{ color: accent, opacity: 0.25 }}
              >
                {String(safeIndex + 1).padStart(2, "0")}
              </div>

              {/* Category & subcategory */}
              <div>
                <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Category</p>
                <p className="text-sm font-semibold text-white/80">{currentProject.subcategory}</p>
              </div>

              {/* Status badge */}
              <div>
                <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Status</p>
                <span
                  className={`inline-block px-3 py-1 text-xs rounded-full border font-medium capitalize ${
                    statusColor[currentProject.status] || "text-white/60 bg-white/5 border-white/20"
                  }`}
                >
                  {currentProject.status.replace("-", " ")}
                </span>
              </div>

              {/* Tags */}
              <div>
                <p className="text-xs uppercase tracking-widest text-white/40 mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {currentProject.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 text-xs rounded-full bg-white/5 border border-white/10 text-white/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3 mt-auto pt-2">
                {currentProject.github && (
                  <Link
                    to={currentProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition"
                  >
                    <FaGithub /> View Code
                  </Link>
                )}
                {currentProject.demo && (
                  <Link
                    to={currentProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition"
                  >
                    <FaExternalLinkAlt size={12} /> Live Demo
                  </Link>
                )}
              </div>
            </div>

            {/* RIGHT — title, description, tech */}
            <div className="flex flex-col gap-5">
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                {currentProject.title}
              </h2>

              <ul className="space-y-2 text-sm sm:text-base text-white/75">
                {currentProject.description.map((d, i) => (
                  <li key={i} className="flex gap-2">
                    <span style={{ color: accent }} className="mt-1 shrink-0">▸</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div>
                <p className="text-xs uppercase tracking-widest text-white/40 mb-2">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {currentProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs sm:text-sm rounded-full bg-white/10 border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation row — outside the card */}
      <div className="flex items-center justify-between px-2">
        <button
          onClick={() => paginate(-1)}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/40 transition text-sm"
        >
          <FaChevronLeft size={14} /> Prev
        </button>

        {/* Dot indicators */}
        <div className="flex gap-2">
          {effectiveProjects.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                background: i === safeIndex ? accent : "rgba(255,255,255,0.2)",
                transform: i === safeIndex ? "scale(1.4)" : "scale(1)",
              }}
            />
          ))}
        </div>

        <button
          onClick={() => paginate(1)}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/40 transition text-sm"
        >
          Next <FaChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default ProjectSlider;
