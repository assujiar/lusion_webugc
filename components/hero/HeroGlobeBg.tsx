"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Html } from "@react-three/drei";
import * as THREE from "three";
import Image from "next/image";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Coordinates for global shipping routes from Jakarta
interface RouteDestination {
  name: string;
  lat: number;
  lng: number;
}

const JAKARTA = { lat: -6.2088, lng: 106.8456 };

const DESTINATIONS: RouteDestination[] = [
  { name: "Los Angeles", lat: 34.0522, lng: -118.2437 }, // North America
  { name: "Rotterdam", lat: 51.9244, lng: 4.4777 }, // Europe
  { name: "Shanghai", lat: 31.2304, lng: 121.4737 }, // East Asia
  { name: "Sydney", lat: -33.8688, lng: 151.2093 }, // Australia
  { name: "Dubai", lat: 25.2048, lng: 55.2708 }, // Middle East
];

const GLOBE_RADIUS = 2;
const BRAND_PRIMARY = "#FF4600";
const BRAND_AMBER = "#FF9F1C";
const BRAND_CINNABAR = "#E35935";

// Pre-computed particle positions using deterministic values (golden ratio distribution)
function generateParticlePositions(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const goldenRatio = (1 + Math.sqrt(5)) / 2;

  for (let i = 0; i < count; i++) {
    // Fibonacci sphere distribution for uniform coverage
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = (2 * Math.PI * i) / goldenRatio;

    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const i3 = i * 3;
    positions[i3] = x * radius;
    positions[i3 + 1] = y * radius;
    positions[i3 + 2] = z * radius;
  }

  return positions;
}

// Pre-computed particle sizes using deterministic pattern
function generateParticleSizes(count: number): Float32Array {
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    // Use sine wave for size variation
    sizes[i] = 0.02 + Math.sin(i * 0.5) * 0.005 + 0.005;
  }

  return sizes;
}

// Convert latitude/longitude to 3D sphere coordinates
function latLngToVector3(lat: number, lng: number, radius: number = GLOBE_RADIUS): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return new THREE.Vector3(x, y, z);
}

// Generate points for the globe wireframe
function GlobeWireframe({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { scrollY } = useUIStore();

  // Generate latitude and longitude lines
  const { latLines, lngLines } = useMemo(() => {
    const latitudeLines: [number, number, number][][] = [];
    const longitudeLines: [number, number, number][][] = [];

    // Latitude lines (horizontal circles)
    const latCount = 9;
    for (let i = 1; i < latCount; i++) {
      const lat = (i / latCount) * 180 - 90;
      const points: [number, number, number][] = [];

      for (let j = 0; j <= 64; j++) {
        const lng = (j / 64) * 360 - 180;
        const vec = latLngToVector3(lat, lng);
        points.push([vec.x, vec.y, vec.z]);
      }

      latitudeLines.push(points);
    }

    // Longitude lines (vertical circles)
    const lngCount = 18;
    for (let i = 0; i < lngCount; i++) {
      const lng = (i / lngCount) * 360 - 180;
      const points: [number, number, number][] = [];

      for (let j = 0; j <= 64; j++) {
        const lat = (j / 64) * 180 - 90;
        const vec = latLngToVector3(lat, lng);
        points.push([vec.x, vec.y, vec.z]);
      }

      longitudeLines.push(points);
    }

    return { latLines: latitudeLines, lngLines: longitudeLines };
  }, []);

  useFrame((state) => {
    if (groupRef.current && !prefersReducedMotion) {
      // Slow rotation
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      // Subtle parallax with scroll
      groupRef.current.rotation.x = scrollY * 0.00005;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Latitude lines */}
      {latLines.map((points, i) => (
        <Line
          key={`lat-${i}`}
          points={points}
          color={BRAND_PRIMARY}
          transparent
          opacity={0.12}
          lineWidth={0.8}
        />
      ))}
      {/* Longitude lines */}
      {lngLines.map((points, i) => (
        <Line
          key={`lng-${i}`}
          points={points}
          color={BRAND_PRIMARY}
          transparent
          opacity={0.08}
          lineWidth={0.5}
        />
      ))}
      {/* Globe outline sphere */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <meshBasicMaterial color={BRAND_PRIMARY} transparent opacity={0.02} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

// Surface particles on the globe
function GlobeParticles({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 300;
    // Use deterministic particle distribution instead of Math.random()
    const positions = generateParticlePositions(count, GLOBE_RADIUS * 1.01);
    const sizes = generateParticleSizes(count);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, []);

  // Cleanup geometry on unmount
  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    if (pointsRef.current && !prefersReducedMotion) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <primitive object={geometry} attach="geometry" />
      <pointsMaterial size={0.025} color={BRAND_AMBER} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

// Animated shipping route arc
function ShippingArc({
  start,
  end,
  color,
  prefersReducedMotion,
  delay = 0,
}: {
  start: { lat: number; lng: number };
  end: { lat: number; lng: number };
  color: string;
  prefersReducedMotion: boolean;
  delay?: number;
}) {
  const [progress, setProgress] = useState(prefersReducedMotion ? 1 : 0);

  const arcPoints = useMemo(() => {
    const startVec = latLngToVector3(start.lat, start.lng);
    const endVec = latLngToVector3(end.lat, end.lng);

    // Calculate arc height based on distance
    const distance = startVec.distanceTo(endVec);
    const arcHeight = GLOBE_RADIUS + Math.min(distance * 0.3, 1.5);

    // Midpoint for control point
    const midVec = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
    midVec.normalize().multiplyScalar(arcHeight);

    // Create quadratic bezier curve
    const curve = new THREE.QuadraticBezierCurve3(startVec, midVec, endVec);
    return curve.getPoints(50).map((p) => [p.x, p.y, p.z] as [number, number, number]);
  }, [start, end]);

  useFrame((state) => {
    if (!prefersReducedMotion) {
      // Animate progress with delay
      const time = (state.clock.elapsedTime - delay + 10) % 10;
      const newProgress = Math.min(Math.max(time / 3, 0), 1);
      setProgress(newProgress);
    }
  });

  // Calculate visible portion of arc
  const visiblePoints = useMemo(() => {
    const endIdx = Math.floor(progress * arcPoints.length);
    return arcPoints.slice(0, Math.max(endIdx, 2));
  }, [arcPoints, progress]);

  if (visiblePoints.length < 2) return null;

  return (
    <group>
      {/* Full arc (faint) */}
      <Line points={arcPoints} color={color} transparent opacity={0.15} lineWidth={1} />
      {/* Animated arc portion */}
      <Line points={visiblePoints} color={color} transparent opacity={0.7} lineWidth={2} />
    </group>
  );
}

// Jakarta marker with pulse animation
function JakartaMarker({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const [showTooltip, setShowTooltip] = useState(false);

  const position = useMemo(() => {
    return latLngToVector3(JAKARTA.lat, JAKARTA.lng, GLOBE_RADIUS * 1.02);
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Keep marker facing camera
      groupRef.current.lookAt(0, 0, 0);
    }

    if (pulseRef.current && !prefersReducedMotion) {
      // Pulse animation
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
      pulseRef.current.scale.set(scale, scale, scale);
      (pulseRef.current.material as THREE.MeshBasicMaterial).opacity = 0.5 - (scale - 1) * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Pulse ring */}
      {!prefersReducedMotion && (
        <mesh ref={pulseRef} rotation={[0, 0, 0]}>
          <ringGeometry args={[0.06, 0.1, 32]} />
          <meshBasicMaterial
            color={BRAND_PRIMARY}
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Main marker dot */}
      <mesh
        onPointerEnter={() => setShowTooltip(true)}
        onPointerLeave={() => setShowTooltip(false)}
      >
        <circleGeometry args={[0.05, 32]} />
        <meshBasicMaterial color={BRAND_PRIMARY} side={THREE.DoubleSide} />
      </mesh>

      {/* Outer glow ring */}
      <mesh>
        <ringGeometry args={[0.05, 0.08, 32]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>

      {/* Tooltip */}
      {showTooltip && (
        <Html
          position={[0.15, 0.1, 0]}
          style={{
            transform: "translate(-50%, -100%)",
            pointerEvents: "none",
          }}
        >
          <div className="px-2 py-1 bg-[var(--bg)] border border-[var(--border-default)] rounded-md shadow-lg whitespace-nowrap">
            <span className="text-xs font-medium text-[var(--text)]">UGC HQ - Jakarta</span>
          </div>
        </Html>
      )}
    </group>
  );
}

// Destination markers
function DestinationMarker({
  destination,
  prefersReducedMotion: _prefersReducedMotion,
}: {
  destination: RouteDestination;
  prefersReducedMotion: boolean;
}) {
  const position = useMemo(() => {
    return latLngToVector3(destination.lat, destination.lng, GLOBE_RADIUS * 1.01);
  }, [destination]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <circleGeometry args={[0.03, 16]} />
        <meshBasicMaterial color={BRAND_AMBER} transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Camera controller
function CameraController() {
  const { camera } = useThree();
  const { scrollY } = useUIStore();
  const currentY = useRef(0);

  useFrame(() => {
    // Subtle camera movement based on scroll
    const targetY = scrollY * 0.0005;
    currentY.current += (targetY - currentY.current) * 0.02;

    // Update camera position using set method to avoid mutation warning
    camera.position.set(camera.position.x, currentY.current, camera.position.z);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// Main 3D Scene
function GlobeScene({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const setSceneReady = useUIStore((state) => state.setSceneReady);

  useEffect(() => {
    setSceneReady(true);
    return () => setSceneReady(false);
  }, [setSceneReady]);

  const arcColors = [BRAND_PRIMARY, BRAND_AMBER, BRAND_CINNABAR, BRAND_PRIMARY, BRAND_AMBER];

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={0.3} color={BRAND_PRIMARY} />
      <pointLight position={[-10, -10, 5]} intensity={0.2} color={BRAND_AMBER} />

      {/* Camera Controller */}
      <CameraController />

      {/* Globe wireframe */}
      <GlobeWireframe prefersReducedMotion={prefersReducedMotion} />

      {/* Surface particles */}
      <GlobeParticles prefersReducedMotion={prefersReducedMotion} />

      {/* Shipping routes from Jakarta */}
      {DESTINATIONS.map((dest, index) => (
        <ShippingArc
          key={dest.name}
          start={JAKARTA}
          end={dest}
          color={arcColors[index]}
          prefersReducedMotion={prefersReducedMotion}
          delay={index * 2}
        />
      ))}

      {/* Jakarta marker */}
      <JakartaMarker prefersReducedMotion={prefersReducedMotion} />

      {/* Destination markers */}
      {DESTINATIONS.map((dest) => (
        <DestinationMarker
          key={dest.name}
          destination={dest}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </>
  );
}

// Fallback component for non-WebGL/mobile
function GlobeFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-full h-full max-w-[600px] max-h-[600px] opacity-30">
        <Image src="/maps/map-hero.svg" alt="" fill className="object-contain" priority={false} />
      </div>
    </div>
  );
}

// Gradient vignette overlay
function VignetteOverlay() {
  return (
    <>
      {/* Top gradient */}
      <div
        className="absolute inset-x-0 top-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, var(--bg) 0%, transparent 100%)",
        }}
      />

      {/* Bottom gradient */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to top, var(--bg) 0%, transparent 100%)",
        }}
      />

      {/* Left gradient */}
      <div
        className="absolute inset-y-0 left-0 w-32 pointer-events-none"
        style={{
          background: "linear-gradient(to right, var(--bg) 0%, transparent 100%)",
        }}
      />

      {/* Right gradient */}
      <div
        className="absolute inset-y-0 right-0 w-32 pointer-events-none"
        style={{
          background: "linear-gradient(to left, var(--bg) 0%, transparent 100%)",
        }}
      />

      {/* Center radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 20%, var(--bg) 80%)",
          opacity: 0.4,
        }}
      />
    </>
  );
}

interface HeroGlobeBgProps {
  className?: string;
}

export function HeroGlobeBg({ className }: HeroGlobeBgProps) {
  const { isDesktop, supportsWebGL, prefersReducedMotion } = useUIStore();

  // Determine if we should render 3D or fallback
  const shouldRender3D = isDesktop && supportsWebGL;

  return (
    <div
      className={cn("absolute inset-0 -z-10 pointer-events-none overflow-hidden", className)}
      aria-hidden="true"
    >
      {shouldRender3D ? (
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
        >
          <GlobeScene prefersReducedMotion={prefersReducedMotion} />
        </Canvas>
      ) : (
        <GlobeFallback />
      )}

      {/* Vignette overlay for text readability */}
      <VignetteOverlay />

      {/* Subtle glow effect using CSS */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: `radial-gradient(ellipse at 60% 50%, var(--brand-primary) 0%, transparent 50%)`,
          filter: "blur(80px)",
        }}
      />
    </div>
  );
}

export default HeroGlobeBg;
