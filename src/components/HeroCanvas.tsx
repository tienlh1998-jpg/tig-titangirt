"use client";

/**
 * HeroCanvas — the Three.js scene for the hero section.
 * Extracted into its own file so Hero.tsx can dynamic-import it,
 * keeping Three.js / @react-three/* out of the initial JS bundle.
 */

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Environment } from "@react-three/drei";
import PC3DModel from "./PC3DModel";

type Props = {
  isMobile: boolean;
};

export default function HeroCanvas({ isMobile }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, isMobile ? 10 : 8], fov: isMobile ? 55 : 45 }}
      dpr={isMobile ? [1, 1] : [1, 2]}
      performance={{ min: 0.5 }}
      gl={{ antialias: !isMobile, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={isMobile ? 0.4 : 0.2} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />

      <Stars
        radius={100}
        depth={50}
        count={isMobile ? 1500 : 5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      <PC3DModel />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 3}
        rotateSpeed={isMobile ? 0.5 : 0.8}
        touches={{ ONE: 2, TWO: 0 }}
      />

      {/* Skip heavy IBL environment on mobile */}
      {!isMobile && <Environment preset="city" />}

      <fog attach="fog" args={["#050510", isMobile ? 12 : 8, 20]} />
    </Canvas>
  );
}
