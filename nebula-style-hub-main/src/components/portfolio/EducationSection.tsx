import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Cylinder, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Trophy } from 'lucide-react';
import * as THREE from 'three';

interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  position: [number, number, number];
  color: string;
}

const educationData: EducationItem[] = [
  {
    id: 'school',
    institution: 'DPS Agra',
    degree: 'High School (X & XII)',
    period: '2018 - 2020',
    score: '93% (XII), 94.8% (X)',
    position: [-4, 2, 0],
    color: '#00f7ff'
  },
  {
    id: 'college',
    institution: 'NIT Allahabad',
    degree: 'B.Tech Computer Science',
    period: '2021 - 2025',
    score: '',
    position: [4, 2, 0],
    color: '#007bff'
  }
];

function TimelinePath() {
  const pathRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (pathRef.current && pathRef.current.material && 'emissiveIntensity' in pathRef.current.material) {
      (pathRef.current.material as any).emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group>
      {/* Main timeline path */}
      <Cylinder ref={pathRef} args={[0.05, 0.05, 10]} rotation={[0, 0, Math.PI / 2]}>
        <meshPhysicalMaterial
          color="#00f7ff"
          emissive="#00f7ff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.8}
        />
      </Cylinder>
      
      {/* Timeline nodes */}
      {educationData.map((item) => (
        <group key={item.id} position={item.position}>
          <Cylinder args={[0.3, 0.3, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <meshPhysicalMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={0.4}
              transparent
              opacity={0.9}
            />
          </Cylinder>
        </group>
      ))}
    </group>
  );
}

function EducationPanel({ education, index }: { education: EducationItem; index: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const [isFlipped, setIsFlipped] = React.useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      const targetRotation = isFlipped ? Math.PI : 0;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotation,
        0.05
      );
      
      // Floating animation
      groupRef.current.position.y = education.position[1] + Math.sin(state.clock.elapsedTime + index) * 0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      position={education.position}
      onPointerEnter={() => setIsFlipped(true)}
      onPointerLeave={() => setIsFlipped(false)}
    >
      {/* Front panel */}
      <Box args={[2.5, 1.5, 0.1]} position={[0, 0, 0.05]}>
        <meshPhysicalMaterial
          color={education.color}
          emissive={education.color}
          emissiveIntensity={0.1}
          transparent
          opacity={0.8}
          transmission={0.2}
        />
      </Box>
      
      {/* Front text */}
      <Text
        position={[0, 0.3, 0.11]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.2}
      >
        {education.institution}
      </Text>
      
      <Text
        position={[0, 0, 0.11]}
        fontSize={0.15}
        color={education.color}
        anchorX="center"
        anchorY="middle"
        maxWidth={2.2}
      >
        {education.degree}
      </Text>

      {/* Back panel */}
      <Box args={[2.5, 1.5, 0.1]} position={[0, 0, -0.05]} rotation={[0, Math.PI, 0]}>
        <meshPhysicalMaterial
          color={education.color}
          emissive={education.color}
          emissiveIntensity={0.2}
          transparent
          opacity={0.9}
        />
      </Box>
      
      {/* Back text */}
      <group rotation={[0, Math.PI, 0]}>
        <Text
          position={[0, 0.3, 0.11]}
          fontSize={0.15}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {education.period}
        </Text>
        
        <Text
          position={[0, -0.1, 0.11]}
          fontSize={0.15}
          color={education.color}
          anchorX="center"
          anchorY="middle"
        >
          {education.score}
        </Text>
      </group>
    </group>
  );
}

function EducationTimeline() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00f7ff" />
      <pointLight position={[-10, 10, -10]} intensity={0.7} color="#007bff" />
      
      <TimelinePath />
      
      {educationData.map((education, index) => (
        <EducationPanel key={education.id} education={education} index={index} />
      ))}
    </>
  );
}

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Education Timeline
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A 3D journey through my academic achievements. Hover over the panels to reveal details!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="h-[500px] w-full glass-card rounded-xl overflow-hidden mb-12"
        >
          <Canvas camera={{ position: [0, 3, 10], fov: 60 }}>
            <EducationTimeline />
          </Canvas>
        </motion.div>

        {/* Education Details Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {educationData.map((education, index) => (
            <motion.div
              key={education.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.2, duration: 0.6 }}
              className="glass-card p-6 group hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div 
                  className="w-4 h-4 rounded-full mr-3 animate-pulse"
                  style={{ backgroundColor: education.color }}
                />
                <GraduationCap className="mr-3 h-6 w-6 text-primary" />
                <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-gradient transition-all duration-300">
                  {education.institution}
                </h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  <span>{education.period}</span>
                </div>
                
                <div className="font-medium text-foreground">
                  {education.degree}
                </div>
                
                <div className="flex items-center">
                  <Trophy className="mr-2 h-4 w-4 text-accent" />
                  <span className="font-medium" style={{ color: education.color }}>
                    {education.score}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};