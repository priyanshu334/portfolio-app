"use client";

import { motion } from "framer-motion";

const skills = [
  {
    title: "Backend & APIs",
    items: ["Go", "REST APIs", "gRPC", "Microservices", "JWT Auth", "RBAC"]
  },
  {
    title: "Databases & Caching",
    items: ["PostgreSQL", "Redis", "Schema Design", "Indexing", "Transactions"]
  },
  {
    title: "DevOps & Cloud",
    items: ["Docker", "Docker Compose", "CI/CD (GitHub Actions)", "Monitoring"]
  },
  {
    title: "Tools & Practices",
    items: ["Git", "System Design", "Concurrency", "Clean Architecture"]
  }
];

export default function Skills() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold">
          Skills & Tech Stack
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((group, i) => (
            <div
              key={i}
              className="border rounded-xl p-6 bg-background/60 backdrop-blur"
            >
              <h3 className="text-xl font-semibold">
                {group.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 text-sm rounded-full border text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
