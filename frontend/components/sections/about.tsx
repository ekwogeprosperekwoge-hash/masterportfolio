"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Briefcase, Users, Database } from "lucide-react";

export function AboutSection() {
  const [profile, setProfile] = useState<{ summary?: string; headline?: string } | null>(null);
  const [stats, setStats] = useState<{ projects: number; skills: number; testimonials: number; experiences: number }>({
    projects: 0, skills: 0, testimonials: 0, experiences: 0,
  });

  useEffect(() => {
    Promise.all([
      fetch("/api/profile").then(r => r.ok ? r.json() : null),
      fetch("/api/projects").then(r => r.ok ? r.json() : []),
      fetch("/api/skills").then(r => r.ok ? r.json() : []),
      fetch("/api/testimonials").then(r => r.ok ? r.json() : []),
      fetch("/api/experiences").then(r => r.ok ? r.json() : []),
    ]).then(([profileData, projects, skills, testimonials, experiences]) => {
      if (profileData) setProfile(profileData);
      setStats({
        projects: Array.isArray(projects) ? projects.length : 0,
        skills: Array.isArray(skills) ? skills.length : 0,
        testimonials: Array.isArray(testimonials) ? testimonials.length : 0,
        experiences: Array.isArray(experiences) ? experiences.length : 0,
      });
    });
  }, []);

  const statItems = [
    { icon: Briefcase, value: `${stats.experiences}+`, label: "Years Experience" },
    { icon: Code2, value: `${stats.projects}+`, label: "Projects Completed" },
    { icon: Users, value: `${stats.testimonials}+`, label: "Testimonials" },
    { icon: Database, value: `${stats.skills}+`, label: "Technologies" },
  ];

  const summary = profile?.summary ||
    "I am a passionate Full Stack Software Engineer building modern, scalable web applications. My journey in tech started with curiosity about how things work on the internet, and evolved into a career dedicated to crafting exceptional digital experiences.";

  return (
    <section id="about" className="section-padding relative">
      <div className="max-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono mb-3">ABOUT ME</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Crafting Digital <span className="text-gradient-hero">Excellence</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-purple-300 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base whitespace-pre-line">
              {summary}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4"
          >
            {statItems.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card rounded-xl p-6 text-center group"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-purple-500/20 transition-all">
                  <stat.icon className="h-5 w-5 text-purple-400" />
                </div>
                <div className="font-display text-2xl font-bold text-gradient-hero mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
