"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";
import { projects } from "./projjectData";

export default function Projects() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold">
          Featured Projects
        </h2>

        <div className="mt-12 space-y-10">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="border rounded-xl p-8 bg-background/60 backdrop-blur"
            >
              <h3 className="text-2xl font-semibold">
                {project.title}
              </h3>

              <p className="mt-3 text-muted-foreground">
                {project.description}
              </p>

              <ul className="mt-6 list-disc list-inside space-y-2 text-muted-foreground">
                {project.highlights.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech, k) => (
                  <span
                    key={k}
                    className="px-3 py-1 text-sm rounded-full border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <Button variant="outline">
                  <Github className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
