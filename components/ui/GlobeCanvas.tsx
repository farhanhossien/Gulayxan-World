'use client';

import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';

// Convert Lat/Lon to 3D Cartesian coordinates on a sphere
function latLonToVector3(lat: number, lon: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.sin(theta));
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.cos(theta);

  return [x, y, z];
}

interface PulseDotProps {
  position: [number, number, number];
  name: string;
}

function PulseDot({ position, name }: PulseDotProps) {
  const meshRef = useRef<THREE.Mesh | null>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(clock.getElapsedTime() * 4) * 0.25;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={position}>
      {/* Visual pulse */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.8} />
      </mesh>
      {/* Outer glow ring */}
      <mesh>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshBasicMaterial color="#f59e0b" wireframe transparent opacity={0.3} />
      </mesh>
      {/* Tooltip Label */}
      <Html distanceFactor={5} center>
        <div className="bg-midnight/90 border border-gold/40 text-gold text-[9px] px-1.5 py-0.5 rounded font-inter font-semibold whitespace-nowrap select-none pointer-events-none shadow-[0_0_5px_rgba(245,158,11,0.3)]">
          {name}
        </div>
      </Html>
    </group>
  );
}

function Globe({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
    }
  });

  // Calculate coordinates
  const radius = 2.2;
  const locations = useMemo(() => [
    { name: 'Karakalpakstan', lat: 42.46, lon: 59.60 },
    { name: 'Interlaken', lat: 46.68, lon: 7.85 },
    { name: 'Berlin', lat: 52.52, lon: 13.40 },
    { name: 'Tokyo', lat: 35.67, lon: 139.65 },
    { name: 'Reykjavik', lat: 64.14, lon: -21.94 }
  ], []);

  const points = useMemo(() => {
    return locations.map(loc => ({
      ...loc,
      pos: latLonToVector3(loc.lat, loc.lon, radius)
    }));
  }, [locations, radius]);

  // Adjust geometry detail for performance
  const sphereSegments = isMobile ? 24 : 48;

  return (
    <group ref={groupRef}>
      {/* Core solid dark sphere */}
      <mesh>
        <sphereGeometry args={[radius - 0.01, sphereSegments, sphereSegments]} />
        <meshBasicMaterial color="#080812" transparent opacity={0.9} />
      </mesh>

      {/* Wireframe outer sphere */}
      <mesh>
        <sphereGeometry args={[radius, sphereSegments, sphereSegments]} />
        <meshBasicMaterial color="#1e40af" wireframe transparent opacity={0.25} />
      </mesh>

      {/* Latitude/Longitude ring grid */}
      <gridHelper args={[radius * 2, 8, '#6b21a8', '#6b21a8']} rotation={[Math.PI / 2, 0, 0]} />

      {/* Pulsing City Points */}
      {points.map((pt, i) => (
        <PulseDot key={i} position={pt.pos} name={pt.name} />
      ))}
    </group>
  );
}

export default function GlobeCanvas() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gold/60 text-xs font-inter uppercase tracking-widest animate-pulse">
        Initializing Universe...
      </div>
    );
  }

  return (
    <div className="w-full h-full relative" style={{ height: '350px', maxHeight: '100%' }}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <Globe isMobile={isMobile} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 2.2}
        />
      </Canvas>
    </div>
  );
}
