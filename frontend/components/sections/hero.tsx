"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";
import { FaGithub, FaFacebook, FaWhatsapp, FaTiktok, FaGoogle } from "react-icons/fa";

export function HeroSection() {
  const [profile, setProfile] = useState<{ full_name?: string; headline?: string; summary?: string; avatar_url?: string } | null>(null);

  useEffect(() => {
    fetch("/api/profile").then(async (res) => {
      if (res.ok) setProfile(await res.json());
    });
  }, []);

  const name = profile?.full_name || "Ekwoge Prosper";
  const [firstName, ...lastParts] = name.split(" ");
  const lastName = lastParts.join(" ");
  const headline = profile?.headline || "Full Stack Software Engineer";
  const summary = profile?.summary || "I create modern, scalable, and elegant digital experiences. Specialized in building premium web applications, business systems, SaaS platforms, and user-focused products.";

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="max-width w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-purple-400 text-sm sm:text-base font-mono mb-4"
            >
              Hi, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
            >
              <span className="text-white">{firstName}</span>
              {lastName && (
                <>
                  <br />
                  <span className="text-gradient-hero">{lastName}</span>
                </>
              )}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl text-gray-300 font-medium mb-6"
            >
              {headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 leading-relaxed max-w-xl mb-8 text-sm sm:text-base"
            >
              {summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="btn-primary px-6 py-3 rounded-lg text-white font-medium text-sm flex items-center gap-2"
              >
                View My Work <ChevronRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="btn-outline px-6 py-3 rounded-lg text-gray-300 font-medium text-sm"
              >
                Contact Me
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-3 pt-4"
            >
              {[
                { icon: FaGithub, href: "https://github.com/ekwogeprosperekwoge-hash", label: "GitHub", color: "#fff" },
                { icon: FaFacebook, href: "https://www.facebook.com/fela.nice.710028", label: "Facebook", color: "#1877F2" },
                { icon: FaWhatsapp, href: "https://wa.me/+237683825970", label: "WhatsApp", color: "#25D366" },
                { icon: FaTiktok, href: "https://www.tiktok.com/@fella.nice?_r=1&_t=ZS-98RPAuEviDZ", label: "TikTok", color: "#fff" },
                { icon: FaGoogle, href: "mailto:ekwogeprosperekwoge@gmail.com", label: "Email", color: "#EA4335" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:-translate-y-1 transition-all duration-300"
                  aria-label={social.label}
                  onMouseEnter={(e) => { e.currentTarget.style.color = social.color; e.currentTarget.style.borderColor = social.color + "40"; e.currentTarget.style.backgroundColor = social.color + "10"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = ""; e.currentTarget.style.borderColor = ""; e.currentTarget.style.backgroundColor = ""; }}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] rounded-full">
              <div className="absolute inset-0 rounded-full bg-purple-500/10 blur-3xl animate-pulse" />
              <div className="absolute inset-[10%] rounded-full bg-purple-500/20 blur-2xl" />
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] rounded-full border border-purple-500/20"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-purple-400/50" />
              <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-400/50" />
              <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-400/50" />
            </motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] rounded-full border border-purple-500/10"
            />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] rounded-full overflow-hidden hero-ring"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/30 via-purple-800/20 to-purple-900/30" />
              <div className="absolute inset-[3px] rounded-full overflow-hidden">
                <img
                  src={profile?.avatar_url || "/images/profile.jpeg"}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center hidden">
                  <span className="font-display text-5xl sm:text-6xl font-bold text-gradient-hero">
                    EP
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 rounded-full ring-2 ring-purple-500/30 ring-offset-2 ring-offset-[#050505]" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={() => scrollTo("about")}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-purple-400/50 hover:text-purple-400 transition-colors"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.button>
      </motion.div>
    </section>
  );
}
