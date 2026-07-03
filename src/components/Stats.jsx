"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const stats = [
  {
    num: 2,
    suffix: "+",
    padZero: true,
    text: "Years of Experience",
  },
  {
    num: 10,
    suffix: "+",
    padZero: false,
    text: "Projects Completed",
  },
  {
    num: 8,
    suffix: "+",
    padZero: true,
    text: "Technologies Mastered",
  },
  {
    num: 500,
    suffix: "+",
    padZero: false,
    text: "Code Commits",
  },
];

const AnimatedNumber = ({ target, padZero, suffix, startDelay }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame;
    let startTime;
    const duration = 2000; // 2 seconds counting duration

    const timer = setTimeout(() => {
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        // Quad ease-out calculation for smooth decelerating count-up
        const easeProgress = 1 - (1 - progress) * (1 - progress);
        setCount(Math.floor(easeProgress * target));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step);
        } else {
          setCount(target);
        }
      };
      animationFrame = requestAnimationFrame(step);
    }, startDelay);

    return () => {
      clearTimeout(timer);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [target, startDelay]);

  const formatted = padZero && count < 10 ? `0${count}` : count;
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
};

const Stats = () => {
  return (
    <section className="pt-6 pb-12 xl:pt-2 xl:pb-8 w-full">
      <div className="container mx-auto px-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 xl:gap-6 max-w-[80vw] mx-auto xl:max-w-none">
          {stats.map((item, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 2.5 + index * 0.1,
                  duration: 0.5,
                  ease: "easeOut",
                }}
                className="flex flex-col items-center justify-center p-4 xl:p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent-Default/40 hover:bg-white/[0.06] transition-all duration-300 group shadow-lg"
              >
                <h3 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold text-accent-Default group-hover:scale-105 transition-transform duration-300">
                  <AnimatedNumber
                    target={item.num}
                    padZero={item.padZero}
                    suffix={item.suffix}
                    startDelay={2600 + index * 100}
                  />
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-light text-center mt-2 group-hover:text-white transition-colors duration-300">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
