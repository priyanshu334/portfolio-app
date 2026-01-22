"use client";

import { motion } from "framer-motion";
import { Home, User, Code2, FolderGit2, Mail } from "lucide-react";

const navItems = [
  { label: "Home", icon: Home, href: "#home" },
  { label: "About", icon: User, href: "#about" },
  { label: "Skills", icon: Code2, href: "#skills" },
  { label: "Projects", icon: FolderGit2, href: "#projects" },
  { label: "Contact", icon: Mail, href: "#contact" },
];

export default function FloatingNav() {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="
        fixed bottom-6 left-1/2 -translate-x-1/2
        z-50
      "
    >
      <div
        className="
          flex items-center gap-2
          rounded-full border
          bg-background/80 backdrop-blur
          shadow-lg
          px-4 py-2
        "
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="
              flex flex-col items-center justify-center
              px-3 py-2 rounded-full
              text-muted-foreground
              hover:text-foreground
              transition-colors
            "
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[10px] mt-1 hidden sm:block">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
