import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function FloatingShape({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.2;
  });
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#0d9488"
          emissive="#0d9488"
          emissiveIntensity={0.2}
          roughness={0.5}
          metalness={0.1}
          transparent
          opacity={0.45}
        />
      </mesh>
    </Float>
  );
}

function Ring({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.x += delta * 0.15;
  });
  return (
    <Float speed={2} floatIntensity={0.3}>
      <mesh ref={meshRef} position={position} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.2, 0.05, 16, 48]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#99f6e4"
          emissiveIntensity={0.2}
          transparent
          opacity={0.35}
        />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <pointLight position={[-10, -10, 5]} intensity={0.3} color="#99f6e4" />
      <FloatingShape position={[3, 1, -2]} scale={1.2} />
      <FloatingShape position={[-2.5, -0.5, -1.5]} scale={0.8} />
      <FloatingShape position={[0, 2, -3]} scale={0.6} />
      <Ring position={[-1, 0.5, -1]} />
      <Ring position={[2, -1, -2]} />
    </>
  );
}
