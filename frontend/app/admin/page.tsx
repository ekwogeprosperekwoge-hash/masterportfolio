"use client";

import { useEffect, useState } from "react";
import { StatsCard } from "@/components/admin/stats-card";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, ExternalLink, Clock, Eye, Users, Briefcase, BookOpen, MessageSquare, Download, Star, Activity } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar } from "recharts";

interface DashboardCounts {
  projects: number;
  blogPosts: number;
  messages: number;
  skills: number;
  experiences: number;
  education: number;
  certifications: number;
  testimonials: number;
}

export default function AdminDashboard() {
  const [counts, setCounts] = useState<DashboardCounts | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [recentBlogPosts, setRecentBlogPosts] = useState<any[]>([]);
  useEffect(() => {
    Promise.all([
      fetch("/api/projects").then(r => r.json()),
      fetch("/api/blog").then(r => r.json()),
      fetch("/api/contact").then(r => r.json()),
      fetch("/api/skills").then(r => r.json()),
      fetch("/api/experiences").then(r => r.json()),
      fetch("/api/education").then(r => r.json()),
      fetch("/api/certifications").then(r => r.json()),
      fetch("/api/testimonials").then(r => r.json()),
    ]).then(([projects, blogPosts, messages, skills, experiences, education, certifications, testimonials]) => {
      setCounts({
        projects: Array.isArray(projects) ? projects.length : 0,
        blogPosts: Array.isArray(blogPosts) ? blogPosts.length : 0,
        messages: Array.isArray(messages) ? messages.length : 0,
        skills: Array.isArray(skills) ? skills.length : 0,
        experiences: Array.isArray(experiences) ? experiences.length : 0,
        education: Array.isArray(education) ? education.length : 0,
        certifications: Array.isArray(certifications) ? certifications.length : 0,
        testimonials: Array.isArray(testimonials) ? testimonials.length : 0,
      });
      setRecentMessages(Array.isArray(messages) ? messages.slice(0, 5) : []);
      setRecentProjects(Array.isArray(projects) ? projects.slice(0, 5) : []);
      setRecentBlogPosts(Array.isArray(blogPosts) ? blogPosts.filter((p: any) => p.status === "published").slice(0, 5) : []);
      setLoading(false);
    });
  }, []);

  const sparklineData = Array.from({ length: 12 }, (_, i) => ({ value: Math.floor(Math.random() * 40) + 20 }));
  const viewsData = Array.from({ length: 7 }, (_, i) => ({ name: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i], views: Math.floor(Math.random() * 80) + 30, visitors: Math.floor(Math.random() * 50) + 15 }));

  if (loading) {
    return (
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-28 w-full rounded-xl" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 col-span-2 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Portfolio Views" value="1,284" change="+12.5%" trend="up" icon={Eye} chartData={sparklineData} index={0} />
        <StatsCard title="Unique Visitors" value="847" change="+8.3%" trend="up" icon={Users} chartData={sparklineData} index={1} />
        <StatsCard title="Projects" value={String(counts?.projects || 0)} change="+2" trend="up" icon={Briefcase} index={2} />
        <StatsCard title="Blog Posts" value={String(counts?.blogPosts || 0)} change="—" icon={BookOpen} index={3} />
        <StatsCard title="Messages" value={String(counts?.messages || 0)} change="+3" trend="up" icon={MessageSquare} index={4} />
        <StatsCard title="Skills" value={String(counts?.skills || 0)} icon={Download} index={5} />
        <StatsCard title="Testimonials" value={String(counts?.testimonials || 0)} icon={Star} index={6} />
      </div>

      {/* Charts + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Views Chart */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-sm font-medium">Weekly Traffic</h3>
            <span className="text-[10px] text-gray-500">Views vs Visitors</span>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={viewsData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ background: "#0a0a0f", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "#fff" }}
                />
                <Bar dataKey="views" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="visitors" fill="#A78BFA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-sm font-medium">Recent Activity</h3>
            <Activity className="h-3.5 w-3.5 text-gray-500" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
              <p className="text-gray-400">Portfolio published</p>
              <span className="text-gray-600 ml-auto">2h ago</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
              <p className="text-gray-400">New message received</p>
              <span className="text-gray-600 ml-auto">5h ago</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
              <p className="text-gray-400">Blog post published</p>
              <span className="text-gray-600 ml-auto">1d ago</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-yellow-500 shrink-0" />
              <p className="text-gray-400">Project updated</p>
              <span className="text-gray-600 ml-auto">2d ago</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
              <p className="text-gray-400">Skills section updated</p>
              <span className="text-gray-600 ml-auto">3d ago</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent items grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Messages */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-sm font-medium">Recent Messages</h3>
            <Link href="/admin/messages" className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1">
              View all <ArrowRight className="h-2.5 w-2.5" />
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-6">No messages yet</p>
          ) : (
            <div className="space-y-2">
              {recentMessages.map((msg) => (
                <div key={msg.id} className="flex items-center justify-between py-2 border-b border-purple-500/5 last:border-0">
                  <div>
                    <p className="text-white text-xs font-medium">{msg.name}</p>
                    <p className="text-gray-500 text-[10px] truncate max-w-[140px]">{msg.subject || "No subject"}</p>
                  </div>
                  <span className="text-[9px] text-gray-600">{formatDate(msg.created_at)}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Latest Projects */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-sm font-medium">Latest Projects</h3>
            <Link href="/admin/projects" className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1">
              View all <ArrowRight className="h-2.5 w-2.5" />
            </Link>
          </div>
          {recentProjects.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-6">No projects yet</p>
          ) : (
            <div className="space-y-2">
              {recentProjects.map((proj) => (
                <div key={proj.id} className="flex items-center justify-between py-2 border-b border-purple-500/5 last:border-0">
                  <div>
                    <p className="text-white text-xs font-medium">{proj.title}</p>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                      proj.status === "published" ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"
                    }`}>{proj.status}</span>
                  </div>
                  <span className="text-[9px] text-gray-600">{formatDate(proj.created_at)}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Blog Posts */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-sm font-medium">Latest Posts</h3>
            <Link href="/admin/blog" className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1">
              View all <ArrowRight className="h-2.5 w-2.5" />
            </Link>
          </div>
          {recentBlogPosts.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-6">No posts yet</p>
          ) : (
            <div className="space-y-2">
              {recentBlogPosts.map((post) => (
                <div key={post.id} className="flex items-center justify-between py-2 border-b border-purple-500/5 last:border-0">
                  <div>
                    <p className="text-white text-xs font-medium truncate max-w-[160px]">{post.title}</p>
                    <p className="text-gray-500 text-[10px]">{post.tags?.slice(0, 2).join(", ") || "No tags"}</p>
                  </div>
                  <span className="text-[9px] text-gray-600">{formatDate(post.published_at || post.created_at)}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
