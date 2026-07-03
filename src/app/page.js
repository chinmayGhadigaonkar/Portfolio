"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { FiDownload } from "react-icons/fi";
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="flex-1 w-full my-4"
    >
      <div className="flex h-full px-5 py-5 flex-col w-full md:flex-row gap-4 justify-between items-center">
        {/* Left Side - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.4, duration: 0.6, ease: "easeOut" }}
          className="flex-1 w-full md:order-none order-2 md:w-3/5 space-y-4 md:space-y-6 flex justify-center flex-col items-center md:items-start text-center md:text-start"
        >
          {/* Role Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.5 }}
            className="space-y-1.5 w-full"
          >
            <span className="text-xs sm:text-sm uppercase tracking-[0.2em] text-accent-Default font-semibold">
              Full-Stack Software Developer
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-white/90">
              Hello I&apos;m
            </h1>
          </motion.div>

          {/* Name */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold w-full leading-tight"
          >
            <span className="bg-gradient-to-r from-accent-Default via-accent-hover to-accent-Default bg-clip-text text-transparent animate-gradient">
              Chinmay Ghadigaonkar
            </span>
            <span className="text-accent-Default">.</span>
          </motion.h2>

          {/* Bio Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8, duration: 0.5 }}
            className="text-sm sm:text-base md:text-lg text-white/70 font-light leading-relaxed max-w-2xl px-2 md:px-0"
          >
            I excel at crafting{" "}
            <span className="text-accent-Default font-semibold">
              elegant digital experiences
            </span>.
            Proficient in modern web frameworks, scalable backend architectures, and cutting-edge software solutions.
          </motion.p>

          {/* CTA Row: Download CV + Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.5 }}
            className="flex justify-center md:justify-start items-center w-full flex-col sm:flex-row gap-3 sm:gap-4 pt-2 md:pt-4"
          >
            <a download="Chinmay_Resume.pdf" href="https://drive.google.com/file/d/1k03zwqMcEfmPWSkLVgejkNm5BwltEtjC/view?usp=drive_link">
              <Button
                size="lg"
                variant="outline"
                className="group relative overflow-hidden border-2 border-accent-Default/50 hover:border-accent-Default transition-all duration-300 w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Download CV
                  <FiDownload className="text-xl group-hover:translate-y-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-accent-Default/10 group-hover:bg-accent-Default/20 transition-all duration-300"></div>
              </Button>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <span className="text-white/40 hidden sm:block">|</span>
              <Social />
            </div>
          </motion.div>

          {/* Tech Stack Pills */}
          <motion.div
            initial={{ opacity: 0 }} Downl
            animate={{ opacity: 1 }}
            transition={{ delay: 3.0, duration: 0.5 }}
            className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-2.5 pt-2 w-full"
          >
            {["React.js", "Next.js", "Node.js", "Express.js", "TypeScript", "MongoDB", "SQL", "TailwindCSS"].map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white/[0.04] border border-white/10 rounded-full text-xs font-mono text-white/70 hover:border-accent-Default/50 hover:text-accent-Default hover:bg-white/[0.08] transition-all duration-300 cursor-default"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side - Photo */}
        <div className="order-1 py-4 flex-1 h-full w-full md:w-2/5 md:order-none">
          <Photo />
        </div>
      </div>

      {/* Animated Count-Up Stats Counter */}
      <Stats />
    </motion.div>
  );
};

export default Home;
