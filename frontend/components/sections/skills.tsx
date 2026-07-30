"use client";

import { motion } from "framer-motion";
import {
  Code2, Terminal, Database, Cloud, Camera, Image as ImageIcon,
  Aperture, Palette, Pen, Sparkles, Printer, Video, FileText, Globe,
} from "lucide-react";

const skills = [
  {
    id: "software-dev",
    title: "Software Development",
    description:
      "Building modern web applications, business systems, SaaS platforms, and scalable digital products.",
    Icon: Code2,
    gradient: "from-violet-600 via-purple-600 to-blue-600",
    badge: "from-violet-500/20 to-blue-500/20",
    badgeBorder: "border-violet-500/20",
    badgeText: "text-violet-300",
    shadowColor: "rgba(139,92,246,0.3)",
    dotColor: "bg-violet-400",
    pattern: "radial-gradient(circle at 1px 1px, rgba(139,92,246,0.15) 1px, transparent 0)",
    subSkills: [
      { Icon: Terminal, label: "Backend Systems" },
      { Icon: Database, label: "Databases" },
      { Icon: Cloud, label: "Cloud & DevOps" },
    ],
  },
  {
    id: "photography",
    title: "Photography",
    description:
      "Professional photography services including portraits, events, commercial shoots, and creative visual storytelling.",
    Icon: Camera,
    gradient: "from-amber-600 via-orange-500 to-yellow-500",
    badge: "from-amber-500/20 to-yellow-500/20",
    badgeBorder: "border-amber-500/20",
    badgeText: "text-amber-300",
    shadowColor: "rgba(245,158,11,0.3)",
    dotColor: "bg-amber-400",
    pattern: "repeating-linear-gradient(45deg, rgba(245,158,11,0.06) 0px, rgba(245,158,11,0.06) 2px, transparent 2px, transparent 8px)",
    subSkills: [
      { Icon: Camera, label: "Portraits & Events" },
      { Icon: ImageIcon, label: "Commercial" },
      { Icon: Aperture, label: "Studio & Lighting" },
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Creative branding, visual identity systems, social media designs, marketing materials, and digital artwork.",
    Icon: Palette,
    gradient: "from-pink-600 via-rose-500 to-purple-600",
    badge: "from-pink-500/20 to-purple-500/20",
    badgeBorder: "border-pink-500/20",
    badgeText: "text-pink-300",
    shadowColor: "rgba(236,72,153,0.3)",
    dotColor: "bg-pink-400",
    pattern: "radial-gradient(circle at 10px 10px, rgba(236,72,153,0.08) 0%, transparent 50%)",
    subSkills: [
      { Icon: Pen, label: "Brand Identity" },
      { Icon: Palette, label: "Visual Design" },
      { Icon: Sparkles, label: "Creative Direction" },
    ],
  },
  {
    id: "picture-framing",
    title: "Picture Framing",
    description:
      "Professional framing of artwork, photographs, certificates, and decorative pieces with premium materials.",
    Icon: ImageIcon,
    gradient: "from-emerald-600 via-teal-500 to-green-500",
    badge: "from-emerald-500/20 to-teal-500/20",
    badgeBorder: "border-emerald-500/20",
    badgeText: "text-emerald-300",
    shadowColor: "rgba(16,185,129,0.3)",
    dotColor: "bg-emerald-400",
    pattern: "repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(16,185,129,0.04) 20px, rgba(16,185,129,0.04) 21px)",
    subSkills: [
      { Icon: ImageIcon, label: "Artwork Framing" },
      { Icon: FileText, label: "Certificates" },
      { Icon: Globe, label: "Gallery Display" },
    ],
  },
  {
    id: "artwork",
    title: "Artwork & Creative Production",
    description:
      "Creative artwork production, digital illustrations, visual storytelling, and artistic design projects.",
    Icon: Pen,
    gradient: "from-orange-600 via-red-500 to-pink-500",
    badge: "from-orange-500/20 to-red-500/20",
    badgeBorder: "border-orange-500/20",
    badgeText: "text-orange-300",
    shadowColor: "rgba(249,115,22,0.3)",
    dotColor: "bg-orange-400",
    pattern: "radial-gradient(ellipse at 50% 50%, rgba(249,115,22,0.1) 0%, transparent 70%)",
    subSkills: [
      { Icon: Palette, label: "Digital Art" },
      { Icon: Sparkles, label: "Illustrations" },
      { Icon: Pen, label: "Creative Projects" },
    ],
  },
  {
    id: "printing",
    title: "Printing & Branding",
    description:
      "Large-format printing, business branding, banners, posters, and marketing materials for businesses.",
    Icon: Printer,
    gradient: "from-indigo-600 via-purple-500 to-violet-500",
    badge: "from-indigo-500/20 to-violet-500/20",
    badgeBorder: "border-indigo-500/20",
    badgeText: "text-indigo-300",
    shadowColor: "rgba(99,102,241,0.3)",
    dotColor: "bg-indigo-400",
    pattern: "repeating-linear-gradient(90deg, rgba(99,102,241,0.05) 0px, rgba(99,102,241,0.05) 4px, transparent 4px, transparent 12px)",
    subSkills: [
      { Icon: Printer, label: "Large Format" },
      { Icon: FileText, label: "Banners & Signs" },
      { Icon: Globe, label: "Business Branding" },
    ],
  },
  {
    id: "content-creation",
    title: "Digital Content Creation",
    description:
      "Content production for brands, businesses, social media, and marketing campaigns across all platforms.",
    Icon: Video,
    gradient: "from-cyan-600 via-blue-500 to-indigo-500",
    badge: "from-cyan-500/20 to-blue-500/20",
    badgeBorder: "border-cyan-500/20",
    badgeText: "text-cyan-300",
    shadowColor: "rgba(34,211,238,0.3)",
    dotColor: "bg-cyan-400",
    pattern: "repeating-linear-gradient(-45deg, rgba(34,211,238,0.06) 0px, rgba(34,211,238,0.06) 2px, transparent 2px, transparent 6px)",
    subSkills: [
      { Icon: Video, label: "Video Production" },
      { Icon: Camera, label: "Social Media" },
      { Icon: Sparkles, label: "Campaigns" },
    ],
  },
];

function CardHeader({ skill }: { skill: (typeof skills)[number] }) {
  const { Icon, gradient, pattern, dotColor } = skill;

  return (
    <div
      className={`relative h-44 overflow-hidden bg-gradient-to-br ${gradient}`}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: pattern,
          backgroundSize: "24px 24px",
        }}
      />

      <div
        className={`absolute -top-6 -right-6 w-20 h-20 ${dotColor}/20 rounded-full blur-2xl`}
      />
      <div
        className={`absolute -bottom-4 -left-4 w-14 h-14 ${dotColor}/15 rounded-full blur-xl`}
      />
      <div
        className={`absolute top-5 left-6 w-2 h-2 ${dotColor}/60 rounded-full`}
      />
      <div
        className={`absolute top-8 right-10 w-1.5 h-1.5 ${dotColor}/40 rounded-full`}
      />
      <div
        className={`absolute bottom-7 left-8 w-2.5 h-2.5 ${dotColor}/30 rounded-full`}
      />
      <div
        className={`absolute bottom-10 right-7 w-1 h-1 ${dotColor}/50 rounded-full`}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-white/15 blur-2xl rounded-full scale-150" />
          <div className="relative w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <Icon className="w-7 h-7 text-white" />
          </div>
        </div>
      </div>

      <Icon className="absolute -bottom-5 -right-5 w-28 h-28 text-white/5" />
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-500/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-width relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium mb-5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Expertise & Services
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Creative Expertise{" "}
            <span className="text-gradient-hero">& Professional Services</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Combining technology, creativity, and craftsmanship to deliver
            exceptional digital and visual experiences.
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 via-purple-400 to-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/5 hover:border-white/15 transition-all duration-500 hover:-translate-y-1.5"
              style={{
                boxShadow: `0 0 0 0 transparent`,
                transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 20px 60px -15px ${skill.shadowColor}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 0 0 0 transparent`;
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(600px circle at 50% 50%, ${skill.shadowColor.replace("0.3", "0.08")}, transparent 60%)`,
                }}
              />

              <CardHeader skill={skill} />

              <div className="p-5 space-y-3.5">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${skill.badge} border ${skill.badgeBorder}`}
                  >
                    <skill.Icon className={`w-4 h-4 ${skill.badgeText}`} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {skill.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {skill.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {skill.subSkills.map((sub) => (
                    <span
                      key={sub.label}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${skill.badge} ${skill.badgeText} border ${skill.badgeBorder} transition-all duration-300 group-hover:scale-105`}
                    >
                      <sub.Icon className="w-3 h-3" />
                      {sub.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
