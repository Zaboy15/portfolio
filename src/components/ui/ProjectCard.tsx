"use client";

import { motion } from "framer-motion";
import { IconExternalLink } from "@tabler/icons-react";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative flex flex-col rounded-xl border border-gray-800 bg-[#111827] p-6 transition-all duration-300 hover:border-cyan-500/40 hover:shadow-[0_0_24px_rgba(6,182,212,0.12)]"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        <div className="flex items-center gap-2 shrink-0">
          {project.metrics && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-medium">
              {project.metrics}
            </span>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors"
              aria-label={`Open ${project.title}`}
            >
              <IconExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-400 leading-relaxed flex-1 mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-md bg-gray-800 text-gray-400 border border-gray-700"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
