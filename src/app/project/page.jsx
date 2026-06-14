"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { SiGithub } from "react-icons/si";
import { RiLiveLine } from "react-icons/ri";

const Projects = () => {
  const projects = [
    
    {
  img: "/image/slackClone.png",
  title: "Slack Clone",
  description: "Slack-inspired chat platform.",
  stack: "PERN Stack, Prisma, Redis, BullMQ, Socket.IO",
  github: "https://github.com/chinmayGhadigaonkar/monorepo",
  live: "https://monorepo-frontend-delta.vercel.app/signin",
},
    {
      img: "/image/ChatApp.png",
      title: "Chat App",
      description: "Real-time messaging application with Socket.IO integration",
      stack: "MERN Stack, Socket.IO",
      github: "https://github.com/chinmayGhadigaonkar/Chat-App-Frontend",
      live: "https://chat-app-frontend-eight-orpin.vercel.app/login",
    },

    {
      img: "/image/EcommerceStore.png",
      title: "MERN Store",
      description: "A full stack e-commerce platform with advanced features",
      stack: "MERN Stack",
      github: "https://github.com/chinmayGhadigaonkar/E-Commerce-Store",
      live: "",
    },
    {
      img: "/image/multiReasearchAgent.png",
      title: "Multi Research Agent",
      description: "AI research agent that collects, analyzes, and summarizes information.",
      stack: "Python, LangChain, Streamlit, MistralAI",
      github: "https://github.com/chinmayGhadigaonkar/Multi-Research-Agent-",
      live: "https://multi-research-agent-test.streamlit.app/",
    },
    {
      img: "/image/LernUp.png",
      title: "LearnUp",
      description: "Interactive learning management system for students",
      stack: "MERN Stack",
      github: "https://github.com/chinmayGhadigaonkar/LearnUp",
      live: "https://github.com/chinmayGhadigaonkar/LearnUp",
    },
    {
      img: "/image/INoteBook.png",
      title: "INotebook",
      description: "Cloud-based note-taking app with secure authentication",
      stack: "MERN Stack",
      github: "https://github.com/chinmayGhadigaonkar/INotebook",
      live: "https://inotebook-fww0.onrender.com/",
    },
    {
      img: "/image/BarberShop.png",
      title: "Barber Shop",
      description: "Modern landing page with smooth animations and booking",
      stack: "HTML, CSS, JS",
      github: "https://github.com/chinmayGhadigaonkar/Barber-Shop-Landing-Page",
      live: "https://barber-shop-landing-page.onrender.com/",
    },
  ];

  // Container animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  // Card animation variants
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9,
    },
    show: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6,
      },
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.2, duration: 0.5, ease: "easeOut" },
      }}
      className="py-16 xl:py-24 min-h-screen"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl xl:text-6xl font-bold mb-4">
            My <span className="text-accent-Default">Projects</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Explore my latest work and creative solutions
          </p>
        </motion.div>
        
        {/* Projects Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-10"
        >
          {projects.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -12,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group cursor-pointer relative bg-[#27272c] rounded-3xl overflow-hidden shadow-2xl hover:shadow-accent-Default/20 transition-all duration-500"
            >
              {/* Glow Effect on Hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-Default to-accent-hover rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 -z-10"></div>
              
              {/* Card Border */}
              <div className="absolute inset-0 rounded-3xl border border-white/5 group-hover:border-accent-Default/50 transition-all duration-500"></div>

              {/* Image Container */}
              <div className="relative w-full h-64 overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-700 ease-out"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#27272c] via-[#27272c]/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="relative p-7 space-y-5 bg-gradient-to-b from-[#27272c] to-[#1f1f23] h-full">
                {/* Title */}
                <h2 className="text-2xl xl:text-3xl font-bold text-white group-hover:text-accent-Default transition-colors duration-300">
                  {item.title}
                </h2>
                
                {/* Description */}
                <p className="text-white/60 text-sm xl:text-base leading-relaxed min-h-[3rem]">
                  {item.description}
                </p>
                
                {/* Tech Stack Badge */}
                <div className="flex items-center gap-2 py-3">
                  <span className="w-2 h-2 rounded-full bg-accent-Default animate-pulse shadow-lg shadow-accent-Default/50"></span>
                  <p className="text-accent-Default text-xs xl:text-sm font-bold tracking-wider uppercase">
                    {item.stack}
                  </p>
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-6 pt-5 border-t border-white/10">
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white/60 hover:text-accent-Default transition-all duration-300 group/link"
                  >
                    <SiGithub className="text-2xl group-hover/link:scale-125 group-hover/link:rotate-12 transition-all duration-300" />
                    <span className="text-sm font-semibold">Code</span>
                  </a>
                  
                  {item.live && (
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-accent-Default/10 hover:bg-accent-Default text-white/60 hover:text-primary rounded-lg transition-all duration-300 group/link border border-accent-Default/20 hover:border-accent-Default"
                    >
                      <RiLiveLine className="text-xl group-hover/link:scale-110 transition-transform duration-300" />
                      <span className="text-sm font-bold">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Animated Corner Accent */}
              <div className="absolute top-0 left-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-Default/30 to-transparent rounded-br-full"></div>
              </div>
              
              {/* Bottom Right Accent */}
              <div className="absolute bottom-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-accent-Default/20 to-transparent rounded-tl-full"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;
