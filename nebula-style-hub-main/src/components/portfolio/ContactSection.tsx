import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Text, Plane } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as THREE from 'three';

function BusinessCard() {
  const groupRef = useRef<THREE.Group>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      const targetRotation = isFlipped ? Math.PI : 0;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotation,
        0.05
      );
      
      // Floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipped(prev => !prev);
    }, 4000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <group
      ref={groupRef}
      onPointerEnter={() => setIsFlipped(true)}
      onPointerLeave={() => setIsFlipped(false)}
    >
      {/* Front of card */}
      <Box args={[4, 2.5, 0.1]} position={[0, 0, 0.05]}>
        <meshPhysicalMaterial
          color="#001122"
          emissive="#00f7ff"
          emissiveIntensity={0.1}
          transparent
          opacity={0.9}
          transmission={0.1}
          roughness={0.1}
          metalness={0.9}
        />
      </Box>
      
      {/* Front text */}
      <Text
        position={[0, 0.5, 0.11]}
        fontSize={0.3}
        color="#00f7ff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/orbitron.woff"
      >
        AADITYA YADAV
      </Text>
      
      <Text
        position={[0, 0.1, 0.11]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Software Developer
      </Text>
      
      <Text
        position={[0, -0.3, 0.11]}
        fontSize={0.1}
        color="#007bff"
        anchorX="center"
        anchorY="middle"
      >
        "Turning ideas into code"
      </Text>

      {/* Back of card */}
      <Box args={[4, 2.5, 0.1]} position={[0, 0, -0.05]} rotation={[0, Math.PI, 0]}>
        <meshPhysicalMaterial
          color="#001122"
          emissive="#007bff"
          emissiveIntensity={0.1}
          transparent
          opacity={0.9}
          transmission={0.1}
          roughness={0.1}
          metalness={0.9}
        />
      </Box>
      
      {/* Back text */}
      <group rotation={[0, Math.PI, 0]}>
        <Text
          position={[0, 0.7, 0.11]}
          fontSize={0.12}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          Contact Details
        </Text>
        
        <Text
          position={[0, 0.3, 0.11]}
          fontSize={0.1}
          color="#00f7ff"
          anchorX="center"
          anchorY="middle"
        >
          daadiitya.007@gmail.com
        </Text>
        
        <Text
          position={[0, 0.1, 0.11]}
          fontSize={0.1}
          color="#00f7ff"
          anchorX="center"
          anchorY="middle"
        >
          +91-9634617373
        </Text>
        
        <Text
          position={[0, -0.1, 0.11]}
          fontSize={0.09}
          color="#007bff"
          anchorX="center"
          anchorY="middle"
        >
          LinkedIn • GitHub
        </Text>
        
        {/* QR Code placeholder */}
        <Box args={[0.8, 0.8, 0.02]} position={[0, -0.6, 0.01]}>
          <meshBasicMaterial color="#ffffff" />
        </Box>
        
        <Text
          position={[0, -1.1, 0.11]}
          fontSize={0.08}
          color="#6a11cb"
          anchorX="center"
          anchorY="middle"
        >
          LinkedIn QR
        </Text>
      </group>
      
      {/* Holographic rings */}
      {Array.from({ length: 3 }).map((_, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <ringGeometry args={[3 + i * 0.5, 3.1 + i * 0.5, 32]} />
          <meshBasicMaterial
            color={i === 0 ? "#00f7ff" : i === 1 ? "#007bff" : "#6a11cb"}
            transparent
            opacity={0.2 - i * 0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function ContactHologram() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00f7ff" />
      <pointLight position={[-5, 5, -5]} intensity={0.7} color="#007bff" />
      <spotLight
        position={[0, 10, 0]}
        angle={Math.PI / 6}
        penumbra={0.5}
        intensity={0.8}
        color="#6a11cb"
      />
      
      <BusinessCard />
    </>
  );
}

const contactInfo = [
  {
    icon: <Mail className="h-5 w-5" />,
    label: 'Email',
    value: 'daadiitya.007@gmail.com',
    href: 'mailto:daadiitya.007@gmail.com',
    color: '#00f7ff'
  },
  {
    icon: <Phone className="h-5 w-5" />,
    label: 'Phone',
    value: '+91-9634617373',
    href: 'tel:+919634617373',
    color: '#007bff'
  },
  {
    icon: <Linkedin className="h-5 w-5" />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/aaditya-yadav',
    href: 'https://www.linkedin.com/in/aaditya-yadav-91ab7a280/',
    color: '#6a11cb'
  },
  {
    icon: <Github className="h-5 w-5" />,
    label: 'GitHub',
    value: 'github.com/aaditya-yadav',
    href: 'https://github.com/daadiity',
    color: '#00f7ff'
  }
];

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-gradient mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to collaborate? Let's create something amazing together!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Holographic Business Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="h-[500px] w-full glass-card rounded-xl overflow-hidden"
          >
            <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
              <ContactHologram />
            </Canvas>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass-card p-8">
              <h3 className="font-heading text-2xl font-bold text-gradient mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center p-4 rounded-lg hover:bg-muted/10 transition-all duration-300"
                  >
                    <div 
                      className="p-3 rounded-full mr-4 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${info.color}20`, border: `2px solid ${info.color}` }}
                    >
                      <div style={{ color: info.color }}>
                        {info.icon}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="font-heading font-medium text-foreground group-hover:text-gradient transition-all duration-300">
                        {info.label}
                      </div>
                      <div className="text-muted-foreground text-sm group-hover:text-foreground transition-colors duration-300">
                        {info.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="glass-card p-8 text-center"
            >
              <h4 className="font-heading text-xl font-bold text-foreground mb-4">
                Ready to Start a Project?
              </h4>
              <p className="text-muted-foreground mb-6">
                Let's discuss your ideas and bring them to life with cutting-edge technology.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="glass-button neon-glow group"
                  onClick={() => window.location.href = 'mailto:daadiitya.007@gmail.com?subject=Project Collaboration'}
                >
                  <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  Send Email
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  className="glass-button border-secondary/30 hover:border-secondary"
                  onClick={() => window.open('https://www.linkedin.com/in/aaditya-yadav-91ab7a280/', '_blank')}
                >
                  <Linkedin className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Connect on LinkedIn
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};