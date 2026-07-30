"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@/lib/validations";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { FaGithub, FaFacebook, FaWhatsapp, FaTiktok, FaGoogle } from "react-icons/fa";

export function ContactSection() {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to send");
      toast.success("Message sent! I'll get back to you soon.");
      reset();
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono mb-3">CONTACT</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Get in <span className="text-gradient-hero">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-purple-300 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-white font-medium text-sm mb-1">Email</h3>
                  <p className="text-gray-400 text-sm">ekwogeprosperekwoge@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-white font-medium text-sm mb-1">Location</h3>
                  <p className="text-gray-400 text-sm">Yaoundé, Cameroon</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-6">
              <h3 className="text-white font-medium text-sm mb-4">Social</h3>
              <div className="flex gap-3">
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
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:-translate-y-1 transition-all duration-300"
                    aria-label={social.label}
                    onMouseEnter={(e) => { e.currentTarget.style.color = social.color; e.currentTarget.style.borderColor = social.color + "40"; e.currentTarget.style.backgroundColor = social.color + "15"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = ""; e.currentTarget.style.borderColor = ""; e.currentTarget.style.backgroundColor = ""; }}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card rounded-xl p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Name</label>
                  <input
                    {...register("name")}
                    className="input-glass w-full px-4 py-2.5 rounded-lg text-sm text-white placeholder-gray-500"
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Email</label>
                  <input
                    {...register("email")}
                    type="email"
                    className="input-glass w-full px-4 py-2.5 rounded-lg text-sm text-white placeholder-gray-500"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-300">Subject</label>
                <input
                  {...register("subject")}
                  className="input-glass w-full px-4 py-2.5 rounded-lg text-sm text-white placeholder-gray-500"
                  placeholder="What's this about?"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-300">Message</label>
                <textarea
                  {...register("message")}
                  rows={5}
                  className="input-glass w-full px-4 py-2.5 rounded-lg text-sm text-white placeholder-gray-500 resize-none"
                  placeholder="Tell me about your project..."
                />
                {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full px-6 py-3 rounded-lg text-white font-medium text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
