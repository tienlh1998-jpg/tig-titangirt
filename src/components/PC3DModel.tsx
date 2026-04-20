"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Box, Cylinder, useGLTF, Html, Center, Bounds } from "@react-three/drei";
import * as THREE from "three";

// Tell useGLTF to use Draco decoder (required for Draco-compressed .glb)
// Decoder WASM files served from Google's CDN — no extra setup needed
useGLTF.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");

// The abstract fallback model in case the real 3D model isn't uploaded yet or fails
function AbstractPCFallback() {
  const groupRef = useRef<THREE.Group>(null);
  const fan1Ref = useRef<THREE.Mesh>(null);
  const fan2Ref = useRef<THREE.Mesh>(null);
  const fan3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
    if (fan1Ref.current) fan1Ref.current.rotation.y -= delta * 5;
    if (fan2Ref.current) fan2Ref.current.rotation.y -= delta * 5;
    if (fan3Ref.current) fan3Ref.current.rotation.y -= delta * 5;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={groupRef} scale={[1.2, 1.2, 1.2]}>
        
        {/* Helper text overlay to instruct user */}
        <Html position={[0, 3, 0]} center>
          <div className="bg-black/80 border border-neon-red text-white p-4 rounded-lg w-64 backdrop-blur-md text-xs font-mono text-center shadow-[0_0_15px_rgba(255,0,60,0.5)] flex flex-col items-center">
            <span className="text-neon-red font-bold block mb-1">MÔ HÌNH THỰC TẾ TRỐNG</span>
            <span>Hãy tải một file <b>pc.glb</b> (mô hình 3D PC) vào thư mục: </span>
            <code className="text-neon-blue bg-white/10 px-1 mt-1 block w-full">public/models/pc.glb</code>
          </div>
        </Html>

        <Box args={[3, 4.5, 3]} position={[0, 0, 0]}>
          <meshPhysicalMaterial transparent opacity={0.3} color="#0a0a0a" metalness={0.9} roughness={0.1} envMapIntensity={2} />
        </Box>
        <Box args={[3.1, 4.6, 3.1]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#111" wireframe />
        </Box>
        <Box args={[0.2, 4, 2.5]} position={[-1.2, 0, 0]}>
          <meshStandardMaterial color="#050505" />
        </Box>
        <Cylinder args={[0.6, 0.6, 0.4, 32]} position={[-1.0, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#222" metalness={0.8} />
          <Cylinder args={[0.65, 0.65, 0.1, 32]} position={[0, 0.2, 0]}>
            <meshBasicMaterial color="#00f3ff" />
          </Cylinder>
        </Cylinder>
        <Box args={[0.5, 1, 2.2]} position={[-0.8, -1, 0.2]}>
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.3} />
        </Box>
        <Box args={[0.55, 0.05, 2.25]} position={[-0.8, -0.6, 0.2]}>
          <meshBasicMaterial color="#ff003c" />
        </Box>
        <group position={[1.4, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <Cylinder ref={fan1Ref} args={[0.5, 0.5, 0.1, 16]} position={[1.3, 0, 0]}>
            <meshStandardMaterial color="#111" />
            <meshBasicMaterial color="#9d00ff" wireframe />
          </Cylinder>
          <Cylinder ref={fan2Ref} args={[0.5, 0.5, 0.1, 16]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#111" />
            <meshBasicMaterial color="#00f3ff" wireframe />
          </Cylinder>
          <Cylinder ref={fan3Ref} args={[0.5, 0.5, 0.1, 16]} position={[-1.3, 0, 0]}>
            <meshStandardMaterial color="#111" />
            <meshBasicMaterial color="#9d00ff" wireframe />
          </Cylinder>
        </group>
        <group position={[-1.0, 1.5, -0.5]}>
          <Box args={[0.8, 0.1, 0.6]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#333" />
          </Box>
          <Box args={[0.8, 0.05, 0.6]} position={[0, 0.1, 0]}>
            <meshBasicMaterial color="#00f3ff" />
          </Box>
        </group>
        <Cylinder args={[0.05, 0.05, 4.2]} position={[1.2, 0, 1.2]}>
          <meshBasicMaterial color="#00f3ff" />
        </Cylinder>
        <Cylinder args={[0.05, 0.05, 4.2]} position={[1.2, 0, -1.2]}>
          <meshBasicMaterial color="#ff003c" />
        </Cylinder>
        <pointLight position={[0, 0, 0]} color="#00f3ff" intensity={50} distance={5} />
        <pointLight position={[-0.8, -1, 0]} color="#ff003c" intensity={30} distance={4} />
      </group>
    </Float>
  );
}

function RealPCGLTF() {
  const { scene } = useGLTF("/models/pc.glb");
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2; // Slowly rotate the 3D PC
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* Bounds automatically scales and centers the downloaded 3D model */}
        {/* Regardless of whether the artist made it 1mm or 1km large! */}
        <Bounds fit clip observe margin={1.2}>
          <Center top>
            <primitive object={scene} />
          </Center>
        </Bounds>
      </group>
    </Float>
  );
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <AbstractPCFallback />;
    }
    return this.props.children;
  }
}

export default function PC3DModel() {
  return (
    <ErrorBoundary>
      <RealPCGLTF />
    </ErrorBoundary>
  );
}
