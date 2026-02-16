"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import ProjectModal from "./ProjectModal";
import { projects, Project } from "@/data/projects";

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <p className="text-[#FFD400] text-sm tracking-[0.3em] uppercase mb-4">
            Портфолио
          </p>
          <h2 className="font-[family-name:var(--font-playfair-display)] text-4xl md:text-6xl text-[#F5F0EB] mb-16">
            Избранные работы
          </h2>
        </AnimatedSection>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5">
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.id}
              delay={index * 0.1}
              className="mb-5 break-inside-avoid"
            >
              <motion.button
                onClick={() => setSelectedProject(project)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className={`relative w-full group cursor-pointer overflow-hidden rounded-xl ${
                  project.aspectRatio === "portrait"
                    ? "aspect-[3/4]"
                    : project.aspectRatio === "landscape"
                      ? "aspect-[4/3]"
                      : "aspect-square"
                }`}
              >
                {/* Project image or gradient fallback */}
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 group-hover:scale-110`}
                  />
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500" />

                {/* Hover content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="text-[#FFD400] text-xs tracking-[0.25em] uppercase mb-3">
                    {project.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-playfair-display)] text-3xl text-[#F5F0EB]">
                    {project.title}
                  </h3>
                </div>

                {/* Bottom label (visible by default, hidden on hover) */}
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/40 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                  <p className="text-[#8A8580] text-xs tracking-[0.15em] uppercase mb-1">
                    {project.category}
                  </p>
                  <h3 className="font-[family-name:var(--font-playfair-display)] text-lg text-[#F5F0EB]/90">
                    {project.title}
                  </h3>
                </div>
              </motion.button>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
