"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { formatDate } from "@/lib/utils";
import { Award, ExternalLink } from "lucide-react";
import type { Certification } from "@/lib/supabase/types";

export function CertificationsSection() {
  const [certifications, setCertifications] = useState<Certification[]>([]);

  useEffect(() => {
    fetch("/api/certifications").then(async (res) => {
      if (res.ok) setCertifications(await res.json());
    });
  }, []);

  if (!certifications.length) return null;

  return (
    <section id="certifications" className="section-padding relative bg-gradient-to-b from-transparent via-purple-500/[0.02] to-transparent">
      <div className="max-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono mb-3">CERTIFICATIONS</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Professional <span className="text-gradient-hero">Credentials</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-purple-300 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-xl p-6 group"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-all">
                <Award className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="font-display text-base font-semibold text-white mb-1">
                {cert.title}
              </h3>
              <p className="text-purple-400 text-sm mb-3">{cert.issuer}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{formatDate(cert.issue_date)}</span>
                {cert.credential_url && (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Verify <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
