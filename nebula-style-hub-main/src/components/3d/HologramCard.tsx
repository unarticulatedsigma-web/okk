import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Text } from '@react-three/drei';
import * as THREE from 'three';

function RotatingCard() {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Box ref={meshRef} args={[3, 4, 0.1]} position={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#001122"
          transparent
          opacity={0.2}
          transmission={0.9}
          roughness={0.1}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#00f7ff"
          emissiveIntensity={0.1}
        />
      </Box>
      
      {/* Holographic border */}
      <Box args={[3.1, 4.1, 0.05]} position={[0, 0, -0.01]}>
        <meshBasicMaterial
          color="#00f7ff"
          transparent
          opacity={0.3}
          wireframe
        />
      </Box>
      
      {/* Glowing edges */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(3, 4, 0.1)]} />
        <lineBasicMaterial color="#00f7ff" />
      </lineSegments>
    </group>
  );
}

interface HologramCardProps {
  className?: string;
}

export const HologramCard: React.FC<HologramCardProps> = ({ className }) => {
  return (
    <div className={`w-64 h-80 ${className}`}>
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#00f7ff" />
        <RotatingCard />
      </Canvas>
    </div>
  );
};