import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Code, Briefcase, Trophy, Mail, GraduationCap } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

const navItems: NavItem[] = [
  { id: 'about', label: 'About', icon: <User size={20} />, color: 'neon-cyan' },
  { id: 'education', label: 'Education', icon: <GraduationCap size={20} />, color: 'neon-blue' },
  { id: 'skills', label: 'Skills', icon: <Code size={20} />, color: 'neon-purple' },
  { id: 'projects', label: 'Projects', icon: <Briefcase size={20} />, color: 'neon-cyan' },
  { id: 'achievements', label: 'Achievements', icon: <Trophy size={20} />, color: 'neon-blue' },
  { id: 'contact', label: 'Contact', icon: <Mail size={20} />, color: 'neon-purple' },
];

export const Navigation: React.FC = () => {
  const [activeItem, setActiveItem] = useState('about');

  const scrollToSection = (sectionId: string) => {
    setActiveItem(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="fixed top-6 left-1/2 transform -translate-x-[55%] z-50"
    >
      <div className="glass-card px-6 py-3">
        <ul className="flex space-x-2">
          {navItems.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
            >
              <button
                onClick={() => scrollToSection(item.id)}
                className={`
                  relative group px-4 py-2 rounded-lg transition-all duration-300
                  hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50
                  ${activeItem === item.id 
                    ? 'bg-primary/20 text-primary shadow-[0_0_20px_hsl(187_100%_50%/0.3)]' 
                    : 'text-muted-foreground hover:text-foreground'
                  }
                `}
                aria-label={item.label}
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 10,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2"
                >
                  <span className="group-hover:animate-pulse">
                    {item.icon}
                  </span>
                  <span className="hidden md:inline font-heading text-sm font-medium">
                    {item.label}
                  </span>
                </motion.div>

                {/* Glow effect */}
                <motion.div
                  className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}
                  style={{
                    background: `radial-gradient(circle, hsl(var(--${item.color})) 0%, transparent 70%)`,
                    filter: 'blur(8px)',
                  }}
                />

                {/* Active indicator */}
                {activeItem === item.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-primary/10 rounded-lg border border-primary/30 -z-10"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};