'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function JewelryRing() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      if (hovered) {
        meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      }
    }
  });

  return (
    <group>
      {/* Main Ring */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Ring Band */}
        <torusGeometry args={[1, 0.1, 16, 32]} />
        <meshStandardMaterial 
          color="#FFD700" 
          metalness={0.8} 
          roughness={0.2}
          emissive="#FFD700"
          emissiveIntensity={hovered ? 0.2 : 0}
        />
        
        {/* Diamond/Gem */}
        <mesh position={[0, 0.8, 0]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial 
            color="#FFFFFF" 
            metalness={0.1} 
            roughness={0.1}
            transparent
            opacity={0.9}
          />
        </mesh>
        
        {/* Additional Gems */}
        <mesh position={[0.7, 0.4, 0]}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial 
            color="#FF69B4" 
            metalness={0.1} 
            roughness={0.1}
            transparent
            opacity={0.8}
          />
        </mesh>
        
        <mesh position={[-0.7, 0.4, 0]}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial 
            color="#87CEEB" 
            metalness={0.1} 
            roughness={0.1}
            transparent
            opacity={0.8}
          />
        </mesh>
      </mesh>

      {/* Floating Sparkles */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sparkles 
          count={50} 
          scale={2} 
          size={2} 
          speed={0.3} 
          color="#FFD700"
          opacity={0.6}
        />
      </Float>
    </group>
  );
}

function JewelryNecklace() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      if (hovered) {
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 3) * 0.2;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Pendant */}
      <mesh
        position={[0, 0, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Heart-shaped pendant */}
        <shapeGeometry args={[new THREE.Shape([
          new THREE.Vector2(0, 1),
          new THREE.Vector2(-0.5, 0.5),
          new THREE.Vector2(-0.5, -0.5),
          new THREE.Vector2(0, -1),
          new THREE.Vector2(0.5, -0.5),
          new THREE.Vector2(0.5, 0.5),
        ])]} />
        <meshStandardMaterial 
          color="#FFD700" 
          metalness={0.9} 
          roughness={0.1}
          emissive="#FFD700"
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>

      {/* Chain */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[0, -0.2 - i * 0.1, 0]}>
          <torusGeometry args={[0.05, 0.02, 8, 16]} />
          <meshStandardMaterial 
            color="#FFD700" 
            metalness={0.8} 
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Gem in pendant */}
      <mesh position={[0, 0.1, 0.1]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial 
          color="#E0115F" 
          metalness={0.1} 
          roughness={0.1}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
}

function JewelryEarrings() {
  const leftEarringRef = useRef<THREE.Group>(null);
  const rightEarringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (leftEarringRef.current && rightEarringRef.current) {
      leftEarringRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.2;
      rightEarringRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2 + Math.PI) * 0.2;
    }
  });

  return (
    <group>
      {/* Left Earring */}
      <group ref={leftEarringRef} position={[-0.8, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial 
            color="#FFD700" 
            metalness={0.8} 
            roughness={0.2}
          />
        </mesh>
        
        {/* Gem */}
        <mesh position={[0, 0, 0.15]}>
          <octahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial 
            color="#87CEEB" 
            metalness={0.1} 
            roughness={0.1}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>

      {/* Right Earring */}
      <group ref={rightEarringRef} position={[0.8, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial 
            color="#FFD700" 
            metalness={0.8} 
            roughness={0.2}
          />
        </mesh>
        
        {/* Gem */}
        <mesh position={[0, 0, 0.15]}>
          <octahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial 
            color="#FF69B4" 
            metalness={0.1} 
            roughness={0.1}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>
    </group>
  );
}

function JewelryBracelet() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      if (hovered) {
        meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      }
    }
  });

  return (
    <group>
      {/* Main Bracelet (torus) */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <torusGeometry args={[1.2, 0.18, 32, 100]} />
        <meshStandardMaterial 
          color="#FFD700" 
          metalness={0.9} 
          roughness={0.15}
          emissive="#FFD700"
          emissiveIntensity={hovered ? 0.2 : 0}
        />
      </mesh>
      {/* Gemstones around the bracelet */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 1.2, Math.sin(angle) * 1.2, 0.12]}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial 
              color={i % 2 === 0 ? "#8A2BE2" : "#FFD700"} 
              metalness={0.5} 
              roughness={0.2}
              emissive={i % 2 === 0 ? "#8A2BE2" : "#FFD700"}
              emissiveIntensity={0.15}
              transparent
              opacity={0.95}
            />
          </mesh>
        );
      })}
      {/* Sparkles */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sparkles 
          count={40} 
          scale={2.2} 
          size={2} 
          speed={0.3} 
          color="#FFD700"
          opacity={0.5}
        />
      </Float>
    </group>
  );
}

interface Jewelry3DModelProps {
  type?: 'ring' | 'necklace' | 'earrings' | 'bracelet';
  className?: string;
}

export function Jewelry3DModel({ type = 'ring', className = '' }: Jewelry3DModelProps) {
  // Remove model selector and state
  const renderModel = () => {
    switch (type) {
      case 'necklace':
        return <JewelryNecklace />;
      case 'earrings':
        return <JewelryEarrings />;
      case 'bracelet':
        return <JewelryBracelet />;
      default:
        return <JewelryRing />;
    }
  };

  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <Environment preset="sunset" />
        <group key={type}>
          {renderModel()}
        </group>
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.5}
          maxDistance={10}
          minDistance={2}
        />
      </Canvas>
    </div>
  );
} 