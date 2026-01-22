"use client";

import { motion } from "framer-motion";
import { Server, Database, Cloud, Shield } from "lucide-react";

const points = [
  {
    icon: Server,
    title: "Backend Architecture",
    desc: "Designing scalable REST & gRPC services with Go, clean architecture, and microservices."
  },
  {
    icon: Database,
    title: "Data & Performance",
    desc: "PostgreSQL schema design, indexing, Redis caching, and async workflows."
  },
  {
    icon: Shield,
    title: "Auth & Security",
    desc: "JWT auth, RBAC, secure APIs, validation, and production-grade error handling."
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    desc: "Dockerized services, CI/CD pipelines, monitoring, and cloud-native deployments."
  }
];

export default function About() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold">
          About Me
        </h2>

        <p className="mt-6 max-w-3xl text-muted-foreground text-lg">
          I’m a backend engineer specializing in Go, focused on building
          scalable, reliable, and production-ready systems. I enjoy designing
          microservices, solving performance bottlenecks, and turning complex
          business requirements into clean backend architectures.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {points.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="border rounded-xl p-6 bg-background/60 backdrop-blur"
            >
              <item.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
