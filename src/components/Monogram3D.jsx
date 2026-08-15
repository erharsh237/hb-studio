import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// 3D Sculpted Crest Emblem matching the official Royal Crown Logo
function SculptedCrownCrestMesh({ mousePos }) {
  const groupRef = useRef();
  const crownRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Continuous smooth autorotation
      groupRef.current.rotation.y += delta * 0.3;

      // Mouse parallax tilt effect
      const targetRotationX = (mousePos.current.y * Math.PI) * 0.15;
      const targetRotationZ = (-mousePos.current.x * Math.PI) * 0.15;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotationZ, 0.05);
    }

    if (crownRef.current) {
      crownRef.current.position.y = 1.6 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  // Champagne Gold Metallic Shader
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e2d5c3'),
    metalness: 0.95,
    roughness: 0.1,
    envMapIntensity: 2.5,
  });

  // Polished Dark Metallic Shader
  const darkMetalMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#14141a'),
    metalness: 0.88,
    roughness: 0.15,
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={1.05}>
      {/* 1. Top Royal Crown Structure */}
      <group ref={crownRef} position={[0, 1.6, 0]}>
        {/* Crown Fleur-de-lis Center Pinnacle */}
        <mesh material={goldMaterial} position={[0, 0.3, 0]}>
          <octahedronGeometry args={[0.25, 0]} />
        </mesh>
        {/* Crown Rim Base */}
        <mesh material={goldMaterial} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.5, 0.06, 16, 32]} />
        </mesh>
        {/* Crown Side Spikes */}
        <mesh material={goldMaterial} position={[-0.35, 0.15, 0]} rotation={[0, 0, -Math.PI / 6]}>
          <coneGeometry args={[0.08, 0.3, 16]} />
        </mesh>
        <mesh material={goldMaterial} position={[0.35, 0.15, 0]} rotation={[0, 0, Math.PI / 6]}>
          <coneGeometry args={[0.08, 0.3, 16]} />
        </mesh>
      </group>

      {/* 2. Main Double Crest Ring Frame */}
      <mesh ref={ringRef} material={goldMaterial} position={[0, 0, 0]}>
        <torusGeometry args={[1.4, 0.08, 32, 100]} />
      </mesh>
      <mesh material={darkMetalMaterial} position={[0, 0, 0]}>
        <torusGeometry args={[1.55, 0.03, 32, 100]} />
      </mesh>

      {/* 3. Center Monogram Monolith "HB" */}
      <group position={[0, 0, 0]}>
        {/* Left Pillar H */}
        <mesh position={[-0.45, 0, 0]} material={goldMaterial}>
          <boxGeometry args={[0.15, 1.4, 0.15]} />
        </mesh>
        {/* Right Pillar H / Base B */}
        <mesh position={[-0.1, 0, 0]} material={goldMaterial}>
          <boxGeometry args={[0.15, 1.4, 0.15]} />
        </mesh>
        {/* Crossbar H */}
        <mesh position={[-0.27, 0, 0]} material={goldMaterial}>
          <boxGeometry args={[0.35, 0.12, 0.15]} />
        </mesh>

        {/* B Loops Right */}
        <mesh position={[0.35, 0, 0]} material={goldMaterial}>
          <boxGeometry args={[0.15, 1.4, 0.15]} />
        </mesh>
        <mesh position={[0.5, 0.35, 0]} rotation={[0, 0, Math.PI / 2]} material={goldMaterial}>
          <torusGeometry args={[0.3, 0.06, 16, 32]} />
        </mesh>
        <mesh position={[0.5, -0.35, 0]} rotation={[0, 0, Math.PI / 2]} material={goldMaterial}>
          <torusGeometry args={[0.32, 0.06, 16, 32]} />
        </mesh>
      </group>

      {/* Outer Wreath Accents */}
      <mesh position={[-1.7, 0, 0]} rotation={[0, 0, Math.PI / 4]} material={goldMaterial}>
        <torusGeometry args={[0.4, 0.03, 16, 32]} />
      </mesh>
      <mesh position={[1.7, 0, 0]} rotation={[0, 0, -Math.PI / 4]} material={goldMaterial}>
        <torusGeometry args={[0.4, 0.03, 16, 32]} />
      </mesh>
    </group>
  );
}

export default function Monogram3D() {
  const mousePos = useRef({ x: 0, y: 0 });
  const containerRef = useRef();
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mousePos.current = { x, y };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        <img src="/logo.svg" alt="HB Studio Logo" className="w-48 h-48 object-contain" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-[450px] md:h-[550px] relative">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        onError={() => setHasError(true)}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Studio Lighting Rig */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 15, 10]} intensity={2.8} color="#e2d5c3" />
        <directionalLight position={[-10, -10, -10]} intensity={1.2} color="#888888" />
        <pointLight position={[0, 5, 2]} intensity={3} color="#ffffff" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <SculptedCrownCrestMesh mousePos={mousePos} />
        </Float>

        <ContactShadows
          position={[0, -2.4, 0]}
          opacity={0.7}
          scale={8}
          blur={2.5}
          far={4}
          color="#000000"
        />

        <Environment preset="studio" />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 3} />
      </Canvas>

      <div className="absolute bottom-4 right-4 text-[10px] font-semibold text-champagne tracking-widest pointer-events-none uppercase">
        [ ROYAL CREST 3D EMBLEM ]
      </div>
    </div>
  );
}
