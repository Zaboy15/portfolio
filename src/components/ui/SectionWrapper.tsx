"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
}

export default function SectionWrapper({
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`max-w-5xl mx-auto px-4 sm:px-6 py-20 ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  label: string;
  title: string;
}

export function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <span className="text-xs font-semibold tracking-widest text-cyan-500 uppercase">
        {label}
      </span>
      <h2 className="mt-1 text-3xl sm:text-4xl font-bold text-white">{title}</h2>
      <div className="mt-3 w-12 h-0.5 bg-cyan-500" />
    </div>
  );
}
