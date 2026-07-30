"use client";

import { motion } from "framer-motion";
import { formatDate } from "@/lib/utils";
import { GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";
import type { Education } from "@/lib/supabase/types";

export function EducationSection() {
  const [education, setEducation] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/education").then(async (res) => {
      if (res.ok) setEducation(await res.json());
      setLoading(false);
    });
  }, []);

  if (loading || !education.length) return null;

  return (
    <section id="education" className="section-padding bg-secondary/30">
      <div className="max-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <GraduationCap className="h-5 w-5 text-purple-500" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(edu.start_date)} – {edu.end_date ? formatDate(edu.end_date) : "Present"}
                    {edu.gpa && ` | GPA: ${edu.gpa}`}
                  </p>
                  {edu.description && (
                    <p className="text-sm text-muted-foreground mt-3">{edu.description}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
