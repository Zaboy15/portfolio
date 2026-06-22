"use client";

import { motion } from "framer-motion";
import { WorkExperience } from "@/types";

interface TimelineItemProps {
  experience: WorkExperience;
  index: number;
}

export default function TimelineItem({ experience, index }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.15 }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Vertical line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-800" />
      {/* Dot */}
      <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-500 ring-4 ring-[#0a0a0a]" />

      <div className="space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <div>
            <h3 className="text-base font-semibold text-white">
              {experience.role}
            </h3>
            <p className="text-cyan-500 text-sm font-medium">
              {experience.company}
            </p>
          </div>
          <span className="text-xs text-gray-500 bg-gray-800/60 border border-gray-700 px-2.5 py-1 rounded-full shrink-0">
            {experience.period}
          </span>
        </div>

        <p className="text-xs text-gray-500 italic">{experience.companyDesc}</p>

        <ul className="mt-3 space-y-1.5">
          {experience.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-500/60 shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {experience.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
