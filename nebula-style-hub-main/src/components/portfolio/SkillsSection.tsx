import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface Skill {
  name: string;
  level: number;
  color: string;
  orbitRadius: number;
  orbitSpeed: number;
}

const skills: Skill[] = [
  { name: 'React', level: 90, color: '#00f7ff', orbitRadius: 3, orbitSpeed: 0.5 },
  { name: 'Node.js', level: 85, color: '#007bff', orbitRadius: 3.5, orbitSpeed: 0.4 },
  { name: 'MongoDB', level: 80, color: '#6a11cb', orbitRadius: 4, orbitSpeed: 0.6 },
  { name: 'Go', level: 75, color: '#00f7ff', orbitRadius: 4.5, orbitSpeed: 0.3 },
  { name: 'C++', level: 85, color: '#007bff', orbitRadius: 2.5, orbitSpeed: 0.7 },
  { name: 'JavaScript', level: 90, color: '#6a11cb', orbitRadius: 5, orbitSpeed: 0.4 },
  { name: 'SQL', level: 80, color: '#00f7ff', orbitRadius: 3.8, orbitSpeed: 0.5 },
  { name: 'Python', level: 75, color: '#007bff', orbitRadius: 4.2, orbitSpeed: 0.6 },
];

function CentralCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group>
      <Sphere ref={meshRef} args={[0.8, 32, 32]} position={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#00f7ff"
          emissive="#00f7ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.9}
          roughness={0.1}
          metalness={0.9}
        />
      </Sphere>
      <Text
        position={[0, 0, 0]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        AADITYA
      </Text>
    </group>
  );
}

function OrbitingSkill({ skill, index }: { skill: Skill; index: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime * skill.orbitSpeed + index * 0.5;
      groupRef.current.rotation.y = time;
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      sphereRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <group position={[skill.orbitRadius, 0, 0]}>
        <Sphere ref={sphereRef} args={[0.8, 16, 16]}>
          <meshPhysicalMaterial
            color={skill.color}
            emissive={skill.color}
            emissiveIntensity={0.3}
            transparent
            opacity={0.9}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.15}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {skill.name}
        </Text>
        <Text
          position={[0, -0.8, 0]}
          fontSize={0.1}
          color={skill.color}
          anchorX="center"
          anchorY="middle"
        >
          {skill.level}%
        </Text>
      </group>

      {/* Orbit trail */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[skill.orbitRadius - 0.02, skill.orbitRadius + 0.02, 64]} />
        <meshBasicMaterial
          color={skill.color}
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function SkillsGalaxy() {
  return (
    <>
      <ambientLight intensity={1} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00f7ff" />
      <pointLight position={[-5, -5, -5]} intensity={0.6} color="#6a11cb" />

      <CentralCore />

      {skills.map((skill, index) => (
        <OrbitingSkill key={skill.name} skill={skill} index={index} />
      ))}
    </>
  );
}

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Skills Galaxy
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Technologies orbiting around my core expertise, each glowing with experience
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="relative h-[600px] w-full glass-card rounded-xl overflow-hidden"
        >
          <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
            <SkillsGalaxy />
          </Canvas>
        </motion.div>

        {/* Skills Legend */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
              className="glass-card p-4 text-center group hover:scale-105 transition-transform duration-300"
            >
              <div
                className="w-3 h-3 rounded-full mx-auto mb-2 group-hover:animate-pulse"
                style={{ backgroundColor: skill.color }}
              />
              <div className="font-heading font-medium text-foreground mb-1">
                {skill.name}
              </div>
              <div className="text-sm text-muted-foreground">
                {skill.level}%
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
