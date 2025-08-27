import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cylinder, Text, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Trophy, Award, Target, Star } from 'lucide-react';
import * as THREE from 'three';

interface Achievement {
  id: string;
  title: string;
  description: string;
  value: string;
  icon: React.ReactNode;
  position: [number, number, number];
  color: string;
  height: number;
}

const achievements: Achievement[] = [
  {
    id: 'codeforces',
    title: 'Codeforces Specialist',
    description: 'Competitive Programming Rating',
    value: '1504',
    icon: <Trophy className="h-5 w-5" />,
    position: [-3, 1, 0],
    color: '#00f7ff',
    height: 2
  },
  {
    id: 'contest',
    title: 'World Rank 409',
    description: 'Codeforces Round 993',
    value: 'Top 2%',
    icon: <Award className="h-5 w-5" />,
    position: [0, 1.5, 0],
    color: '#007bff', 
    height: 2.5
  },
  {
    id: 'problems',
    title: '1000+ Problems',
    description: 'Solved across platforms',
    value: '1000+',
    icon: <Target className="h-5 w-5" />,
    position: [3, 1.2, 0],
    color: '#6a11cb',
    height: 2.2
  },
  {
    id: 'hackathons',
    title: 'Hackathon Winner',
    description: 'Multiple hackathon victories',
    value: '3x',
    icon: <Star className="h-5 w-5" />,
    position: [-1.5, 0.8, 1.5],
    color: '#00f7ff',
    height: 1.8
  }
];

function TrophyPedestal({ achievement }: { achievement: Achievement }) {
  const groupRef = useRef<THREE.Group>(null);
  const trophyRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = achievement.position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
    
    if (trophyRef.current) {
      trophyRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={achievement.position}>
      {/* Pedestal */}
      <Cylinder args={[0.6, 0.8, achievement.height]} position={[0, achievement.height / 2, 0]}>
        <meshPhysicalMaterial
          color={achievement.color}
          emissive={achievement.color}
          emissiveIntensity={0.1}
          transparent
          opacity={0.8}
          metalness={0.9}
          roughness={0.1}
        />
      </Cylinder>
      
      {/* Trophy */}
      <group position={[0, achievement.height + 0.5, 0]}>
        <Sphere ref={trophyRef} args={[0.3]} position={[0, 0.2, 0]}>
          <meshPhysicalMaterial
            color="#FFD700"
            emissive="#FFD700"
            emissiveIntensity={0.3}
            transparent
            opacity={0.9}
            metalness={1}
            roughness={0.1}
          />
        </Sphere>
        
        <Cylinder args={[0.2, 0.2, 0.3]} position={[0, -0.15, 0]}>
          <meshPhysicalMaterial
            color="#FFD700"
            emissive="#FFD700"
            emissiveIntensity={0.2}
            transparent
            opacity={0.9}
            metalness={1}
            roughness={0.1}
          />
        </Cylinder>
      </group>
      
      {/* Achievement title */}
      <Text
        position={[0, achievement.height + 1.2, 0]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {achievement.title}
      </Text>
      
      <Text
        position={[0, achievement.height + 0.9, 0]}
        fontSize={0.2}
        color={achievement.color}
        anchorX="center"
        anchorY="middle"
      >
        {achievement.value}
      </Text>
      
      {/* Glow effect */}
      <pointLight 
        position={[0, achievement.height + 0.5, 0]} 
        intensity={0.5} 
        color={achievement.color}
        distance={3}
      />
    </group>
  );
}

function TrophyRoom() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#FFD700" />
      <pointLight position={[-10, 10, -10]} intensity={0.6} color="#00f7ff" />
      <spotLight
        position={[0, 15, 0]}
        angle={Math.PI / 4}
        penumbra={0.5}
        intensity={1}
        color="#ffffff"
        castShadow
      />
      
      {achievements.map((achievement) => (
        <TrophyPedestal key={achievement.id} achievement={achievement} />
      ))}
      
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshPhysicalMaterial
          color="#001122"
          transparent
          opacity={0.3}
          metalness={1}
          roughness={0.1}
        />
      </mesh>
    </>
  );
}

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Trophy Chamber
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of competitive programming achievements and recognition
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="h-[600px] w-full glass-card rounded-xl overflow-hidden mb-12"
        >
          <Canvas 
            camera={{ position: [0, 5, 8], fov: 60 }}
            shadows
          >
            <TrophyRoom />
          </Canvas>
        </motion.div>

        {/* Achievement Details */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
              className="glass-card p-6 text-center group hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <div 
                  className="p-3 rounded-full group-hover:animate-pulse transition-all duration-300"
                  style={{ backgroundColor: `${achievement.color}20`, border: `2px solid ${achievement.color}` }}
                >
                  <div style={{ color: achievement.color }}>
                    {achievement.icon}
                  </div>
                </div>
              </div>
              
              <h3 className="font-heading text-lg font-bold text-foreground mb-2 group-hover:text-gradient transition-all duration-300">
                {achievement.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-3">
                {achievement.description}
              </p>
              
              <div 
                className="font-heading text-2xl font-bold group-hover:animate-pulse"
                style={{ color: achievement.color }}
              >
                {achievement.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};