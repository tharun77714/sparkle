"use client";

import React, { useRef, useState, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stage, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Loader2 } from 'lucide-react';

// --- Ring Component ---
// Clicks to spin, showcasing the gemstone.
function Ring(props: any) {
  const meshRef = useRef<THREE.Group>(null);
  const [isClicked, setIsClicked] = useState(false);

  // Animation logic runs on every frame
  useFrame((state, delta) => {
    if (isClicked && meshRef.current) {
      // Smoothly spin the ring when clicked
      meshRef.current.rotation.y += delta * 1.5; // Adjust speed here
    }
  });

  return (
    <group ref={meshRef} {...props} onClick={() => setIsClicked(!isClicked)}>
      {/* The main band of the ring */}
      <mesh>
        <torusGeometry args={[0.8, 0.08, 16, 100]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* The gemstone */}
      <mesh position={[0, 0, 0.8]}>
        <cylinderGeometry args={[0.2, 0.1, 0.2, 6]} />
        <meshStandardMaterial color="#7DF9FF" metalness={0.1} roughness={0.1} transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

// --- Bracelet Component ---
// Clicks to open and close its clasp.
function Bracelet(props: any) {
  const groupRef = useRef<THREE.Group>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Animate the two halves of the bracelet
  useFrame((state, delta) => {
    if (groupRef.current && groupRef.current.children.length >= 2) {
      // Target rotation based on the 'isOpen' state
      const targetRotation = isOpen ? Math.PI / 4 : 0;
      // Smoothly interpolate the first half's rotation (ease-in-out)
      (groupRef.current.children[0] as THREE.Mesh).rotation.y = THREE.MathUtils.lerp(
        (groupRef.current.children[0] as THREE.Mesh).rotation.y,
        -targetRotation,
        0.05
      );
      // Smoothly interpolate the second half's rotation
      (groupRef.current.children[1] as THREE.Mesh).rotation.y = THREE.MathUtils.lerp(
        (groupRef.current.children[1] as THREE.Mesh).rotation.y,
        targetRotation,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef} {...props} onClick={() => setIsOpen(!isOpen)}>
      {/* First half of the bracelet */}
      <mesh rotation={[Math.PI / 2, Math.PI / 2, 0]}>
        <torusGeometry args={[1.5, 0.1, 16, 50, Math.PI]} />
        <meshStandardMaterial color="#C0C0C0" metalness={1.0} roughness={0.15} />
      </mesh>
      {/* Second half of the bracelet */}
      <mesh rotation={[Math.PI / 2, -Math.PI / 2, 0]}>
        <torusGeometry args={[1.5, 0.1, 16, 50, Math.PI]} />
        <meshStandardMaterial color="#C0C0C0" metalness={1.0} roughness={0.15} />
      </mesh>
    </group>
  );
}

// --- Necklace Component ---
// Clicks to lift and rotate, showcasing the pendant.
function Necklace(props: any) {
  const groupRef = useRef<THREE.Group>(null);
  const [isLifted, setIsLifted] = useState(false);
  const initialPosition = props.position || [0, 0, 0];

  // Animation logic runs on every frame
  useFrame(() => {
    if (groupRef.current) {
      // Determine target position and rotation based on 'isLifted' state
      const targetPosition = isLifted
        ? [initialPosition[0], initialPosition[1] + 1, initialPosition[2]]
        : initialPosition;
      const targetRotation = isLifted ? 0.5 : 0; // Target Y-axis rotation

      // Smoothly interpolate position (ease-in-out)
      groupRef.current.position.lerp(new THREE.Vector3(...targetPosition), 0.05);
      // Smoothly interpolate rotation
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation, 0.05);
    }
  });

  return (
    <group ref={groupRef} {...props} onClick={() => setIsLifted(!isLifted)}>
      {/* The chain */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.05, 16, 100]} />
        <meshStandardMaterial color="#BCA571" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* The pendant */}
      <mesh position={[0, -2.5, 0]}>
        <dodecahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#e5e4e2" metalness={1.0} roughness={0.1} />
      </mesh>
    </group>
  );
}

// --- Main 3D Scene Component ---
function JewelryScene() {
  return (
    <Canvas camera={{ fov: 45, position: [-5, 5, 12] }}>
      {/* Stage component sets up a nice, soft-shadowed, centered environment */}
      <Stage environment="city" intensity={0.6}>
        <group>
          <Necklace position={[0, 1.5, 0]} />
          <Ring position={[-3.5, -2, 1]} scale={1.5} />
          <Bracelet position={[3.5, -1.5, 0]} scale={1.2} />
        </group>
      </Stage>

      {/* Subtle sparkles for a luxury feel */}
      <Sparkles count={80} scale={8} size={1} speed={0.4} color="#FFD700" />

      {/* OrbitControls allow the user to rotate the camera */}
      <OrbitControls 
        makeDefault 
        autoRotate 
        autoRotateSpeed={0.5} 
        minPolarAngle={Math.PI / 4} 
        maxPolarAngle={Math.PI / 2}
        enableZoom={true}
        enablePan={false}
      />
    </Canvas>
  );
}

// --- Main Export Component ---
export default function Jewelry3DShowcase() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full h-full relative flex items-center justify-center">
        <div className="flex items-center justify-center h-full">
          <Loader2 className="h-12 w-12 animate-spin text-amber-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Suspense fallback={
        <div className="flex items-center justify-center h-full">
          <Loader2 className="h-12 w-12 animate-spin text-amber-400" />
        </div>
      }>
        <JewelryScene />
      </Suspense>
    </div>
  );
} 