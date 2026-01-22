"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const fullText = "I design and build scalable, cloud-native backend systems using Go, microservices, PostgreSQL, Redis, and Docker.";
  
  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 30); // Adjust speed here (lower = faster)
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 38 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl text-center px-4 relative z-10"
      >
        {/* Greeting text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-4"
        >
          <span className="text-blue-400 text-lg md:text-xl font-medium">
            Hi there, I'm a Backend Developer
          </span>
        </motion.div>

        {/* Typing text */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white min-h-[200px] md:min-h-[240px] flex items-center justify-center">
          <span>
            {displayedText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-1 h-8 md:h-12 bg-blue-500 ml-1 align-middle"
            />
          </span>
        </h1>

        {/* Buttons with stagger animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
        >
          <Button 
            size="lg" 
            className="font-bold"
            
          >
            View Projects
          </Button>
          <Button 
            size="lg" 
            variant="outline"
          >
            Contact Me
          </Button>
        </motion.div>

        {/* Tech stack badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {["Go", "PostgreSQL", "Redis", "Docker", "Microservices"].map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + i * 0.1 }}
              className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full text-sm text-slate-300 hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}