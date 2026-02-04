'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useUIStore } from '@/lib/stores/ui-store';

// Logistics Grid - represents global trade routes
function LogisticsGrid() {
  const gridRef = useRef<THREE.Group>(null);
  const { scrollY } = useUIStore();

  // Create grid lines as point arrays for Line component
  const gridLines = useMemo(() => {
    const lines: [number, number, number][][] = [];
    const spacing = 1.5;
    const count = 8;

    for (let i = -count; i <= count; i++) {
      // Horizontal lines
      lines.push([
        [-count * spacing, 0, i * spacing],
        [count * spacing, 0, i * spacing],
      ]);
      // Vertical lines
      lines.push([
        [i * spacing, 0, -count * spacing],
        [i * spacing, 0, count * spacing],
      ]);
    }

    return lines;
  }, []);

  useFrame((state) => {
    if (gridRef.current) {
      // Subtle rotation based on time and scroll
      gridRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
      gridRef.current.position.y = -2 + scrollY * 0.0005;
    }
  });

  return (
    <group ref={gridRef} position={[0, -2, -5]} rotation={[-Math.PI * 0.3, 0, 0]}>
      {gridLines.map((points, i) => (
        <Line
          key={i}
          points={points}
          color="#FF4600"
          transparent
          opacity={0.15}
          lineWidth={1}
        />
      ))}
    </group>
  );
}

// Route Arc - represents shipping routes
function RouteArc({ startPoint, endPoint, color }: {
  startPoint: [number, number, number];
  endPoint: [number, number, number];
  color: string;
}) {
  const arcPoints = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...startPoint),
      new THREE.Vector3(
        (startPoint[0] + endPoint[0]) / 2,
        Math.max(startPoint[1], endPoint[1]) + 2,
        (startPoint[2] + endPoint[2]) / 2
      ),
      new THREE.Vector3(...endPoint)
    );
    return curve.getPoints(50).map(p => [p.x, p.y, p.z] as [number, number, number]);
  }, [startPoint, endPoint]);

  return (
    <Line
      points={arcPoints}
      color={color}
      transparent
      opacity={0.6}
      lineWidth={2}
    />
  );
}

// Floating Container Cube - represents cargo
function FloatingContainer({ position, scale = 1, delay = 0 }: {
  position: [number, number, number];
  scale?: number;
  delay?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 + delay;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.1;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + delay) * 0.2;
    }
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.2}
      floatIntensity={0.3}
      floatingRange={[-0.1, 0.1]}
    >
      <mesh ref={meshRef} position={position} scale={scale * 0.3}>
        <boxGeometry args={[1, 0.6, 0.5]} />
        <meshStandardMaterial
          color="#FF4600"
          emissive="#FF4600"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

// Particle Field - ambient atmosphere
function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null);
  const { scrollY } = useUIStore();

  const geometry = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 15 - 5;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      particlesRef.current.position.y = scrollY * -0.001;
    }
  });

  return (
    <points ref={particlesRef}>
      <primitive object={geometry} attach="geometry" />
      <pointsMaterial
        size={0.02}
        color="#FF9F1C"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

// Glass Sphere - represents global connectivity
function GlassSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { scrollY } = useUIStore();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.x = scrollY * 0.0001;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -3]}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial
        color="#1D2A44"
        transparent
        opacity={0.1}
        metalness={0.9}
        roughness={0.1}
        side={THREE.BackSide}
      />
      <mesh>
        <sphereGeometry args={[1.48, 64, 64]} />
        <meshStandardMaterial
          color="#FF4600"
          transparent
          opacity={0.05}
          wireframe
        />
      </mesh>
    </mesh>
  );
}

// Camera controller for smooth movements
function CameraController() {
  const { camera } = useThree();
  const { scrollY } = useUIStore();

  useFrame((state) => {
    // Subtle camera movement based on mouse and scroll
    const targetY = 0.5 + scrollY * 0.001;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.lookAt(0, 0, -3);
  });

  return null;
}

// Main Scene
function Scene() {
  const setSceneReady = useUIStore((state) => state.setSceneReady);

  useEffect(() => {
    setSceneReady(true);
    return () => setSceneReady(false);
  }, [setSceneReady]);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} color="#FFFFFF" />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#FF4600" />
      <pointLight position={[5, -5, 0]} intensity={0.3} color="#FF9F1C" />

      {/* Camera Controller */}
      <CameraController />

      {/* Background Elements */}
      <ParticleField />
      <LogisticsGrid />

      {/* Central Focus */}
      <GlassSphere />

      {/* Shipping Routes */}
      <group position={[0, 0, -3]}>
        <RouteArc
          startPoint={[-3, 0, 0]}
          endPoint={[3, 0, -1]}
          color="#FF4600"
        />
        <RouteArc
          startPoint={[2, 0, 1]}
          endPoint={[-2, 0, -2]}
          color="#FF9F1C"
        />
        <RouteArc
          startPoint={[-1, 0, 2]}
          endPoint={[2, 0, -1]}
          color="#E35935"
        />
      </group>

      {/* Floating Containers */}
      <FloatingContainer position={[-2.5, 1, -2]} scale={1.2} delay={0} />
      <FloatingContainer position={[2.8, 0.5, -4]} scale={0.8} delay={1.5} />
      <FloatingContainer position={[0, 1.5, -5]} scale={1} delay={3} />
      <FloatingContainer position={[-1.5, -0.5, -3]} scale={0.6} delay={2} />
    </>
  );
}

export function LogisticsScene() {
  const { isDesktop, supportsWebGL, prefersReducedMotion } = useUIStore();

  // Only render on desktop with WebGL support and no motion preference
  if (!isDesktop || !supportsWebGL || prefersReducedMotion) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.5, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
