"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Eye, Users, Briefcase, MessageSquare, ArrowUp, ArrowDown } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar, LineChart, Line } from "recharts";

const weeklyData = [
  { name: "Mon", views: 124, visitors: 82 },
  { name: "Tue", views: 156, visitors: 103 },
  { name: "Wed", views: 189, visitors: 134 },
  { name: "Thu", views: 145, visitors: 98 },
  { name: "Fri", views: 210, visitors: 167 },
  { name: "Sat", views: 98, visitors: 72 },
  { name: "Sun", views: 87, visitors: 61 },
];

const monthlyData = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  pageviews: Math.floor(Math.random() * 500) + 200,
  visitors: Math.floor(Math.random() * 300) + 100,
}));

export default function AdminAnalyticsPage() {
  const [counts, setCounts] = useState({ projects: 0, messages: 0, posts: 0 });
  const [timeframe, setTimeframe] = useState<"weekly" | "monthly">("weekly");

  useEffect(() => {
    Promise.all([
      fetch("/api/projects").then(r => r.json()),
      fetch("/api/contact").then(r => r.json()),
      fetch("/api/blog").then(r => r.json()),
    ]).then(([projects, messages, posts]) => setCounts({
      projects: Array.isArray(projects) ? projects.length : 0,
      messages: Array.isArray(messages) ? messages.length : 0,
      posts: Array.isArray(posts) ? posts.length : 0,
    }));
  }, []);

  const isWeekly = timeframe === "weekly";
  const displayData = isWeekly ? weeklyData : monthlyData;
  const dataKey = isWeekly ? "name" : "month";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-white">Analytics</h1>
          <p className="text-xs text-gray-500 mt-0.5">Detailed insights and performance metrics.</p>
        </div>
        <div className="flex items-center border border-purple-500/20 rounded-lg overflow-hidden">
          <button onClick={() => setTimeframe("weekly")} className={`px-3 py-1.5 text-xs ${timeframe === "weekly" ? "bg-purple-500/20 text-purple-400" : "text-gray-500 hover:text-gray-300"}`}>Weekly</button>
          <button onClick={() => setTimeframe("monthly")} className={`px-3 py-1.5 text-xs ${timeframe === "monthly" ? "bg-purple-500/20 text-purple-400" : "text-gray-500 hover:text-gray-300"}`}>Monthly</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Page Views", value: "1,284", change: "+12.5%", up: true, icon: Eye },
          { title: "Unique Visitors", value: "847", change: "+8.3%", up: true, icon: Users },
          { title: "Projects", value: String(counts.projects), change: "—", up: true, icon: Briefcase },
          { title: "Messages", value: String(counts.messages), change: "+3", up: true, icon: MessageSquare },
        ].map((stat, idx) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <stat.icon className="h-4 w-4 text-purple-400" />
              </div>
              {stat.change !== "—" && (
                <span className={`flex items-center gap-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded-full ${stat.up ? "text-green-400 bg-green-500/10" : "text-red-400 bg-red-500/10"}`}>
                  {stat.up ? <ArrowUp className="h-2.5 w-2.5" /> : <ArrowDown className="h-2.5 w-2.5" />}
                  {stat.change}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">{stat.title}</p>
            <p className="text-xl font-bold text-white font-display">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-5"
        >
          <h3 className="text-white text-sm font-medium mb-4">Page Views & Visitors</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={displayData as any}>
                <XAxis dataKey={dataKey} axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "#0a0a0f", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "8px", fontSize: "12px" }} labelStyle={{ color: "#fff" }} />
                <Area type="monotone" dataKey="views" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.1} strokeWidth={2} />
                <Area type="monotone" dataKey="visitors" stroke="#A78BFA" fill="#A78BFA" fillOpacity={0.05} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-5"
        >
          <h3 className="text-white text-sm font-medium mb-4">Traffic Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={displayData as any}>
                <XAxis dataKey={dataKey} axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "#0a0a0f", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "8px", fontSize: "12px" }} labelStyle={{ color: "#fff" }} />
                <Bar dataKey="pageviews" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="visitors" fill="#6D28D9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
