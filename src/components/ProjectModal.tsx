"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#161616] border border-[#252525] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Project Image Area */}
        <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-2xl">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
          />
          <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22n%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.9%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23n)%22%2F%3E%3C%2Fsvg%3E')]" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-[#F5F0EB]/80 hover:text-[#F5F0EB] hover:bg-black/60 transition-all"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12">
          <span className="text-[#C8A87C] text-xs tracking-[0.3em] uppercase">
            {project.category}
          </span>
          <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-5xl text-[#F5F0EB] mt-3 mb-6">
            {project.title}
          </h2>

          <p className="text-[#8A8580] text-lg mb-10 leading-relaxed max-w-2xl">
            {project.description}
          </p>

          <div className="grid md:grid-cols-3 gap-8 pt-8 border-t border-[#252525]">
            <div>
              <h3 className="text-[#C8A87C] text-xs tracking-[0.25em] uppercase mb-3">
                Идея
              </h3>
              <p className="text-[#8A8580] text-sm leading-relaxed">
                {project.details.idea}
              </p>
            </div>
            <div>
              <h3 className="text-[#C8A87C] text-xs tracking-[0.25em] uppercase mb-3">
                Задача
              </h3>
              <p className="text-[#8A8580] text-sm leading-relaxed">
                {project.details.task}
              </p>
            </div>
            <div>
              <h3 className="text-[#C8A87C] text-xs tracking-[0.25em] uppercase mb-3">
                Результат
              </h3>
              <p className="text-[#8A8580] text-sm leading-relaxed">
                {project.details.result}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
