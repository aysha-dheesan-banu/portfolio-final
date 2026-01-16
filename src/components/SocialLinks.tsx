import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Twitter, Youtube, Mail } from "lucide-react";

const socials = [
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/aysha-dheesan-banu", color: "#0077b5" },
  { name: "GitHub", icon: Github, url: "https://github.com", color: "#fff" },
  { name: "Email", icon: Mail, url: "mailto:dheesanaysha@gmail.com", color: "#00d4ff" },
];

interface SocialLinksProps {
  variant?: "horizontal" | "vertical";
  showLabels?: boolean;
}

export const SocialLinks = ({ variant = "horizontal", showLabels = false }: SocialLinksProps) => {
  return (
    <div className={`flex ${variant === "vertical" ? "flex-col" : "flex-row"} gap-4 justify-center`}>
      {socials.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
          whileHover={{ 
            scale: 1.2, 
            rotate: 5,
            boxShadow: `0 0 20px ${social.color}40`,
          }}
          whileTap={{ scale: 0.9 }}
          className="relative p-3 rounded-xl glass group cursor-pointer"
        >
          <social.icon 
            size={24} 
            className="transition-colors duration-300"
            style={{ color: social.color }}
          />
          {showLabels && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="ml-3 text-sm font-medium"
            >
              {social.name}
            </motion.span>
          )}
          
          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle, ${social.color}20 0%, transparent 70%)`,
            }}
          />
        </motion.a>
      ))}
    </div>
  );
};
