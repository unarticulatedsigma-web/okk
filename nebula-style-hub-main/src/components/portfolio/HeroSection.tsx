import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, FileText, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HologramCard } from '@/components/3d/HologramCard';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-neon-purple/5 via-transparent to-neon-cyan/5"></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6"
            >
              <h1 className="font-heading text-5xl lg:text-7xl font-bold mb-4">
                Hi, I'm{' '}
                <span className="text-gradient">Aaditya</span>{' '}
                <motion.span
                  animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="inline-block"
                >
                  👋
                </motion.span>
              </h1>
              <div className="font-heading text-2xl lg:text-3xl font-medium text-muted-foreground mb-2">
                Software Developer
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl"
            >
              Turning ideas into code, and code into{' '}
              <span className="text-gradient-purple font-medium">experiences</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                className="glass-button neon-glow group"
                onClick={() => window.open('https://drive.google.com/file/d/165fT6yjXirVUikp2PTG7VXuEfMlOpV4b/view?usp=sharing', '_blank')}
              >
                <FileText className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                View Resume
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="glass-button group border-primary/30 hover:border-primary"
                onClick={() => window.open('https://github.com/daadiity', '_blank')}
              >
                <Github className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                GitHub
                <ExternalLink className="ml-2 h-4 w-4 opacity-70" />
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="glass-button group border-secondary/30 hover:border-secondary"
                onClick={() => window.open('https://www.linkedin.com/in/aaditya-yadav-91ab7a280/', '_blank')}
              >
                <Linkedin className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                LinkedIn
                <ExternalLink className="ml-2 h-4 w-4 opacity-70" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right 3D Hologram Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: -30 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <HologramCard className="float" />
              
              {/* Holographic Info Overlay */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="glass-card p-6 max-w-48"
                >
                  <div className="font-heading text-lg font-bold text-gradient mb-2">
                    Aaditya Yadav
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">
                    Software Developer
                  </div>
                  <div className="flex justify-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-secondary rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-150"></div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-primary rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};