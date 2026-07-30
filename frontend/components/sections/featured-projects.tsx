"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useProjects } from "@/hooks/use-projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

export function FeaturedProjectsSection() {
  const { projects, loading } = useProjects();

  if (loading) return null;

  const featured = projects.filter((p) => p.featured).slice(0, 3);

  if (!featured.length) return null;

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="max-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link href={`/projects/${project.slug}`}>
                <div className="glass rounded-xl p-6 h-full group cursor-pointer transition-all duration-300 hover:translate-y(-2px)">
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
                    {project.tech_stack?.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {(project.tech_stack?.length || 0) > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.tech_stack!.length - 3}
                      </Badge>
                    )}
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

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Link href="/projects">
            <Button variant="outline" className="gap-2">
              View All Projects <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
