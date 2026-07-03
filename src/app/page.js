"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { FiDownload } from "react-icons/fi";
import Social from "@/components/Social";
import Photo from "@/components/Photo";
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
      <div className="flex h-full px-5 py-5 flex-col w-full md:flex-row gap-2 justify-between">
        {/* Left Side - Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.4, duration: 0.6, ease: "easeOut" }}
          className="flex-1 w-full md:order-none order-2 md:w-3/5 space-y-4 md:space-y-6 flex justify-center flex-col items-center md:items-start text-center md:text-start"
        >
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.5 }}
            className="space-y-1 md:space-y-2 w-full"
          >
            <p className="text-sm md:text-base lg:text-lg text-white/70 font-light tracking-wide">
              👋 Welcome to my portfolio
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl w-full font-bold leading-tight">
              Hello I&apos;m
            </h1>
          </motion.div>

          {/* Name with Gradient */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl w-full font-extrabold bg-gradient-to-r from-accent-Default via-accent-hover to-accent-Default bg-clip-text text-transparent pb-2 animate-gradient"
          >
            Chinmay Ghadigaonkar
            <span className="text-accent-Default">.</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8, duration: 0.5 }}
            className="text-sm sm:text-base md:text-lg text-white/70 font-light leading-relaxed max-w-2xl px-2 md:px-0"
          >
            I excel at crafting{" "}
            <span className="text-accent-Default font-semibold">elegant digital experiences</span>.
            <br />
            Proficient in various programming languages, frameworks, and cutting-edge technology.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.5 }}
            className="flex justify-center md:justify-start items-center w-full flex-col sm:flex-row gap-3 sm:gap-4 pt-2 md:pt-4"
          >
            <a download="Chinmay_Resume.pdf" href="/Chinmay_Resume.pdf">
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

          {/* Stats or Tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.0, duration: 0.5 }}
            className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-3 pt-2 w-full"
          >
            {["Full Stack Developer", "PERN Developer", "Frontend Developer" , "Backend Developer"].map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1.5 md:px-4 md:py-2 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-white/70 hover:border-accent-Default/50 hover:text-accent-Default transition-all duration-300"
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
    </motion.div>
  );
};

export default Home;
