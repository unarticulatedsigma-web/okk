import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as THREE from 'three';

interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  color: string;
}

const projects: Project[] = [
  {
    id: 'go-pilot',
    name: 'Go-Pilot',
    description: 'Shortest Path Finder with advanced algorithms and real-time visualization',
    technologies: ['Go', 'Algorithm', 'Pathfinding', 'Visualization'],
    githubUrl: 'https://github.com/daadiity/Go-Pilot',
    liveUrl: 'https://go-pilot.onrender.com/',
    color: '#00f7ff'
  },
  {
    id: 'go-hunt',
    name: 'Go Hunt',
    description: 'High-performance search engine built with Go and PostgreSQL',
    technologies: ['Go', 'PostgreSQL', 'Full-text Search', 'Web Crawling'],
    githubUrl: 'https://github.com/daadiity/GoHunt',
    color: '#007bff'
  },
  {
    id: 'ghostdev',
    name: 'GhostDev',
    description: 'Real-time AI chat application with MERN stack and Socket.IO',
    technologies: ['MERN', 'Socket.IO', 'AI Integration', 'Real-time'],
    githubUrl: 'https://github.com/daadiity/GhostDev',
    color: '#6a11cb'
  },
  {
    id: 'raysveda-intern',
    name: 'Software Development Intern – RaysVeda',
    description: 'GetMyIndia – Project: RaysVeda Allahabad\nMay 2025 – Aug 2025\nKey contributor to RaysVeda, a platform making Vedic knowledge and rituals accessible online by enabling users to book spiritual services and connect with experts. Developed the entire frontend from scratch using React, Tailwind CSS, and Figma; delivered a seamless, modern user experience. Built and integrated backend services with Node.js, Express, and MongoDB; Deployed it on Render.',
    technologies: ['React', 'Tailwind CSS', 'Figma', 'Node.js', 'Express', 'MongoDB', 'Render'],
    githubUrl: '',
    liveUrl: 'https://qwert-frontend.onrender.com/',
    color: '#f59e42'
  }
];

function ProjectCube({ project, position, isHovered, onHover }: {
  project: Project;
  position: [number, number, number];
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      if (isHovered) {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
        groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 2) * 0.05;
        groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.1;
      } else {
        groupRef.current.rotation.y += 0.005;
        groupRef.current.position.y = position[1];
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
    >
      {/* Main cube */}
      <Box ref={meshRef} args={[2, 2, 2]}>
        <meshPhysicalMaterial
          color={project.color}
          emissive={project.color}
          emissiveIntensity={isHovered ? 0.3 : 0.1}
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.9}
          transmission={0.1}
        />
      </Box>
      
      {/* Project name */}
      <Text
        position={[0, 0, 1.1]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={3}
      >
        {project.name}
      </Text>
      
      {/* Holographic wireframe */}
      <Box args={[2.1, 2.1, 2.1]}>
        <meshBasicMaterial
          color={project.color}
          wireframe
          transparent
          opacity={isHovered ? 0.5 : 0.2}
        />
      </Box>
      
      {/* Particle effects when hovered */}
      {isHovered && Array.from({ length: 20 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 4
          ]}
        >
          <sphereGeometry args={[0.02]} />
          <meshBasicMaterial color={project.color} />
        </mesh>
      ))}
    </group>
  );
}

function ProjectShowroom() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00f7ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#6a11cb" />
      <pointLight position={[0, 10, -10]} intensity={0.7} color="#007bff" />
      
      {projects.map((project, index) => (
        <ProjectCube
          key={project.id}
          project={project}
          position={[(index - 1) * 4, 0, 0]}
          isHovered={hoveredProject === project.id}
          onHover={(hovered) => setHoveredProject(hovered ? project.id : null)}
        />
      ))}
    </>
  );
}

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Project Showroom And Professional Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Interactive 3D showcase of my latest projects. Hover over the cubes to explore!
          </p>
        </motion.div>

        {/* 3D Project Cubes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="h-[500px] w-full glass-card rounded-xl overflow-hidden mb-12"
        >
          <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
            <ProjectShowroom />
          </Canvas>
        </motion.div>

        {/* Project Details Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.2, duration: 0.6 }}
              onClick={() => setSelectedProject(project)}
              className="glass-card p-6 group cursor-pointer hover:scale-105 transition-all duration-300"
              onMouseEnter={() => setSelectedProject(project)}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-2xl font-bold text-foreground group-hover:text-gradient transition-all duration-300">
                  {project.name}
                </h3>
                <div 
                  className="w-4 h-4 rounded-full animate-pulse"
                  style={{ backgroundColor: project.color }}
                />
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-muted/20 text-foreground text-sm rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                {project.githubUrl && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="glass-button border-primary/30 hover:border-primary flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(project.githubUrl, '_blank');
                    }}
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                )}
                {project.liveUrl && (
                  <Button
                    size="sm"
                    className="glass-button neon-glow flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(project.liveUrl, '_blank');
                    }}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};