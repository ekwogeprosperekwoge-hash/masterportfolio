"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useProjects } from "@/hooks/use-projects";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ExternalLink, Github } from "lucide-react";

export default function ProjectsPage() {
  const { projects, loading } = useProjects();
  const [search, setSearch] = useState("");
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const allTechs = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach((p) => p.tech_stack?.forEach((t) => techs.add(t)));
    return Array.from(techs).sort();
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      const matchesTech = !activeTech || p.tech_stack?.includes(activeTech);
      return matchesSearch && matchesTech;
    });
  }, [projects, search, activeTech]);

  return (
    <div className="pt-24 section-padding">
      <div className="max-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Projects</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            A collection of projects I&apos;ve built, spanning web applications,
            open-source contributions, and experimental work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mt-8 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          <Badge
            variant={!activeTech ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setActiveTech(null)}
          >
            All
          </Badge>
          {allTechs.map((tech) => (
            <Badge
              key={tech}
              variant={activeTech === tech ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setActiveTech(activeTech === tech ? null : tech)}
            >
              {tech}
            </Badge>
          ))}
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-xl p-6 animate-pulse">
                <div className="aspect-video rounded-lg bg-muted/50 mb-4" />
                <div className="h-5 bg-muted/50 rounded w-3/4 mb-2" />
                <div className="h-4 bg-muted/50 rounded w-full mb-1" />
                <div className="h-4 bg-muted/50 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No projects found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link href={`/projects/${project.slug}`}>
                  <div className="glass rounded-xl p-6 h-full group cursor-pointer transition-all duration-300 hover:-translate-y-1">
                    <div className="aspect-video rounded-lg bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-transparent mb-4 flex items-center justify-center">
                      <span className="font-display text-3xl font-bold text-gradient">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-gradient transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech_stack?.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      {project.live_url && <ExternalLink className="h-4 w-4" />}
                      {project.github_url && <Github className="h-4 w-4" />}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
