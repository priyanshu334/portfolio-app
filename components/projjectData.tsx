export const projects = [
  {
    title: "Cloud-Native Order & Payments Platform",
    description:
      "A production-grade microservices platform handling orders and payments with distributed workflows.",
    highlights: [
      "Microservices architecture with service-level databases",
      "JWT authentication with secure role-based access",
      "Redis-based async processing & caching",
      "Dockerized services with CI/CD pipelines"
    ],
    tech: ["Go", "PostgreSQL", "Redis", "Docker", "JWT", "CI/CD"],
    github: "#",
  },
  {
    title: "Microservices E-commerce Backend",
    description:
      "Scalable e-commerce backend with independent services for auth, products, orders, and payments.",
    highlights: [
      "REST & gRPC APIs with validation and pagination",
      "PostgreSQL schema design with indexing",
      "RBAC-based secure authentication",
      "Clean architecture & service isolation"
    ],
    tech: ["Go", "PostgreSQL", "gRPC", "Docker", "RBAC"],
    github: "#",
  }
];
