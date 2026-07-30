"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { formatDate } from "@/lib/utils";
import { Briefcase } from "lucide-react";
import type { Experience } from "@/lib/supabase/types";

export function ExperienceSection() {
  const [experiences, setExperiences] = useState<Experience[]>([]);

  useEffect(() => {
    fetch("/api/experiences").then(async (res) => {
      if (res.ok) setExperiences(await res.json());
    });
  }, []);

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono mb-3">EXPERIENCE</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Work <span className="text-gradient-hero">History</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-purple-300 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500/50 via-purple-500/20 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.15 }}
                className="relative pl-14"
              >
                {/* Timeline dot */}
                <div className="absolute left-[11px] top-1 w-[18px] h-[18px] rounded-full bg-[#050505] border-2 border-purple-500/50 flex items-center justify-center">
                  <div className="w-[6px] h-[6px] rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
                </div>

                <div className="glass-card rounded-xl p-6">
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-purple-400 text-sm">{exp.company}</p>
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-800/50 px-3 py-1 rounded-full">
                      {formatDate(exp.start_date)} — {exp.current ? "Present" : formatDate(exp.end_date)}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
