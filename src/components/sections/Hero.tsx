"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  IconMail,
  IconBrandLinkedin,
  IconDownload,
} from "@tabler/icons-react";
import { personal } from "@/data/personal";

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-64px)] flex items-center overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <FadeUp delay={0}>
              <span className="inline-block text-xs font-semibold tracking-widest text-cyan-500 uppercase mb-4">
                Portfolio
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {personal.name}
              </h1>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="mt-2 text-xl sm:text-2xl font-medium text-cyan-400">
                {personal.title}
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="mt-4 text-base text-gray-400 leading-relaxed max-w-lg">
                {personal.summary}
              </p>
            </FadeUp>

            <FadeUp delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500 text-[#0a0a0a] font-semibold text-sm hover:bg-cyan-400 transition-colors"
                >
                  <IconMail size={16} />
                  Contact Me
                </a>
                <a
                  href={personal.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-700 text-gray-300 font-semibold text-sm hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
                >
                  <IconDownload size={16} />
                  Download CV
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-700 text-gray-400 text-sm hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
                >
                  <IconBrandLinkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Right: Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-xl scale-110" />
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden ring-2 ring-cyan-500/50">
                <Image
                  src="/avatar.jpg"
                  alt="Zakario Lesrahmanto"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <span className="text-xs text-gray-600">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
