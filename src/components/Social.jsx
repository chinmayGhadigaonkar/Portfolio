import Link from "next/link";
import React from "react";
import { FiLinkedin, FiTwitter, FiGithub, FiInstagram } from "react-icons/fi";

const socials = [
  {
    icon: <FiLinkedin />,
    path: "https://www.linkedin.com/in/chinmay-ghadigaonkar-0b1b3b1b1/",
    name: "LinkedIn",
  },
  {
    icon: <FiTwitter />,
    path: "https://x.com/ChinmayGhadiga1",
    name: "Twitter",
  },
  {
    icon: <FiGithub />,
    path: "https://github.com/chinmayGhadigaonkar",
    name: "GitHub",
  },
  {
    icon: <FiInstagram />,
    path: "https://www.instagram.com/",
    name: "Instagram",
  },
];

const Social = () => {
  return (
    <div className="flex items-center gap-3">
      {socials.map((item, index) => {
        return (
          <Link
            key={index}
            target="_blank"
            rel="noopener noreferrer"
            title={item.name}
            className="w-10 h-10 border border-accent-Default/50 rounded-full flex justify-center items-center text-accent-Default text-base hover:bg-accent-Default hover:text-primary hover:border-accent-Default hover:scale-110 hover:shadow-[0_0_15px_rgba(0,255,153,0.5)] transition-all duration-300"
            href={item.path}
          >
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default Social;
