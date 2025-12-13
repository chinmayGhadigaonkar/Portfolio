"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { SiGithub } from "react-icons/si";
import { RiLiveLine } from "react-icons/ri";

const Projects = () => {
  const projects = [
    {
      img: "/image/EcommerceStore.png",
      title: "MERN Store",
      description: "A full stack store",
      stack: "MERN Stack",
      github: "https://github.com/chinmayGhadigaonkar/E-Commerce-Store",
      live: "",
    },
    {
      img: "/image/ChatApp.png",
      title: "Chat App",
      description: "A full stack Chat App  ",
      stack: "MERN Stack, Socket Io",
      github: "https://github.com/chinmayGhadigaonkar/Chat-App-Frontend",
      live: "https://chat-app-frontend-eight-orpin.vercel.app/login",
    },
    {
      img: "/image/LernUp.png",
      title: "LearnUp",
      description: "A full stack project  ",
      stack: "MERN Stack",
      github: "https://github.com/chinmayGhadigaonkar/LearnUp",
      live: "",
    },
    {
      img: "/image/INoteBook.png",
      title: "INotebook",
      description: "A full stack note taking app",
      stack: "MERN Stack",
      github: "https://github.com/chinmayGhadigaonkar/INotebook",
      live: "https://inotebook-fww0.onrender.com/",
    },
    {
      img: "/image/BarberShop.png",
      title: "Barber Shop",
      description: "A static website for a barber shop",
      stack: "HTML, CSS, JS",
      github: "https://github.com/chinmayGhadigaonkar/Barber-Shop-Landing-Page",
      live: "https://barber-shop-landing-page.onrender.com/",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.4, duration: 0.4, ease: "easeIn" },
      }}
      className="py-12 xl:py-0 min-h-screen"
    >
      <div className="container mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl xl:text-5xl font-bold text-center mb-16"
        >
          My <span className="text-accent">Projects</span>
        </motion.h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="group relative bg-gradient-to-br from-secondary/60 to-secondary/30 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-accent/50 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h2>
                
                <p className="text-white/70 text-base leading-relaxed">
                  {item.description}
                </p>
                
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                  <p className="text-accent text-sm font-semibold tracking-wide uppercase">
                    {item.stack}
                  </p>
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white/70 hover:text-accent transition-all duration-300 group/link"
                  >
                    <SiGithub className="text-2xl group-hover/link:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  
                  {item.live && (
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-white/70 hover:text-accent transition-all duration-300 group/link"
                    >
                      <RiLiveLine className="text-2xl group-hover/link:scale-110 transition-transform" />
                      <span className="text-sm font-medium">Live</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Accent Border Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent/20 via-transparent to-accent/20"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;
