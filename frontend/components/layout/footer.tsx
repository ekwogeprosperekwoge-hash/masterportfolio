"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaFacebook, FaWhatsapp, FaTiktok, FaGoogle } from "react-icons/fa";

export function Footer() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    fetch("/api/profile").then(async (res) => {
      if (res.ok) setProfile(await res.json());
    });
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/ekwogeprosperekwoge-hash", label: "GitHub", color: "#fff" },
    { icon: FaFacebook, href: "https://www.facebook.com/fela.nice.710028", label: "Facebook", color: "#1877F2" },
    { icon: FaWhatsapp, href: "https://wa.me/+237683825970", label: "WhatsApp", color: "#25D366" },
    { icon: FaTiktok, href: "https://www.tiktok.com/@fella.nice?_r=1&_t=ZS-98RPAuEviDZ", label: "TikTok", color: "#fff" },
    { icon: FaGoogle, href: "mailto:ekwogeprosperekwoge@gmail.com", label: "Email", color: "#EA4335" },
  ];

  return (
    <footer className="relative border-t border-purple-500/10 bg-[#050505]">
      <div className="max-width px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display text-lg font-bold mb-3 text-white">{profile?.full_name || "Portfolio"}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{profile?.headline || "Building exceptional digital experiences."}</p>
          </div>

          <div>
            <h4 className="text-white font-medium text-sm mb-3">Quick Links</h4>
            <div className="space-y-2">
              {["About", "Skills", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                  className="block text-sm text-gray-500 hover:text-purple-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-medium text-sm mb-3">Connect</h4>
            <div className="flex gap-3 mb-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:-translate-y-1 transition-all duration-300"
                  aria-label={social.label}
                  onMouseEnter={(e) => { e.currentTarget.style.color = social.color; e.currentTarget.style.borderColor = social.color + "40"; e.currentTarget.style.backgroundColor = social.color + "15"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = ""; e.currentTarget.style.borderColor = ""; e.currentTarget.style.backgroundColor = ""; }}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            {profile?.email && <p className="text-xs text-gray-600">{profile.email}</p>}
          </div>
        </div>

        <div className="pt-8 border-t border-purple-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} {profile?.full_name || "Portfolio"}. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 hover:bg-purple-500/20 hover:text-purple-300 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
