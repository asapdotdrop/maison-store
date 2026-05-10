"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ---------- Flowing silk fabric ----------
function FabricMesh({
  mouseX,
  mouseY,
}: {
  mouseX: React.MutableRefObject<number>;
  mouseY: React.MutableRefObject<number>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const t = useRef(0);

  // High-density plane — more segments = smoother cloth waves
  const geo = useMemo(() => new THREE.PlaneGeometry(2.6, 3.8, 56, 72), []);

  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#ddd8cc"),
        roughness: 0.28,
        metalness: 0.0,
        side: THREE.DoubleSide,
        // Sheen = silk/satin shimmering highlight
        sheen: 0.9,
        sheenColor: new THREE.Color("#c9a84c"),
        sheenRoughness: 0.25,
      }),
    []
  );

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    t.current += delta * 0.55;

    // Animate vertices: layered sine waves → natural fabric ripple
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z =
        Math.sin(x * 1.4 + t.current * 0.9) * 0.20 +
        Math.sin(y * 1.1 + t.current * 0.7) * 0.14 +
        Math.sin((x + y) * 0.9 + t.current * 0.5) * 0.10 +
        Math.sin(x * 2.8 - t.current * 0.6) * 0.05 +
        Math.sin(y * 2.2 + t.current * 0.4) * 0.04;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();

    // Smooth mouse-driven tilt
    meshRef.current.rotation.y +=
      (mouseX.current * 0.35 - meshRef.current.rotation.y) * 0.05;
    meshRef.current.rotation.x +=
      (-mouseY.current * 0.18 - meshRef.current.rotation.x) * 0.05;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geo}
      material={mat}
      rotation={[0, 0.05, 0.06]}
    />
  );
}

// ---------- Decorative golden hoop ----------
function GoldenHoop() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.18;
    ref.current.rotation.x += delta * 0.07;
  });
  return (
    <mesh ref={ref} position={[0.6, -0.3, -0.8]}>
      <torusGeometry args={[1.35, 0.012, 16, 120]} />
      <meshStandardMaterial
        color="#c9a84c"
        roughness={0.15}
        metalness={0.9}
        emissive="#c9a84c"
        emissiveIntensity={0.12}
      />
    </mesh>
  );
}

// ---------- Second thin hoop (opposite axis) ----------
function GoldenHoop2() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * 0.12;
    ref.current.rotation.y -= delta * 0.09;
  });
  return (
    <mesh ref={ref} position={[-0.5, 0.4, -1.2]}>
      <torusGeometry args={[0.85, 0.008, 16, 100]} />
      <meshStandardMaterial
        color="#c9a84c"
        roughness={0.2}
        metalness={0.85}
        emissive="#c9a84c"
        emissiveIntensity={0.08}
      />
    </mesh>
  );
}

// ---------- Refined floating particles ----------
function Particles() {
  const ref = useRef<THREE.Points>(null);

  const { geo, mat } = useMemo(() => {
    const count = 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribute in a loose sphere around the fabric
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.8 + Math.random() * 2.2;
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const m = new THREE.PointsMaterial({
      color: "#d4cebd",
      size: 0.016,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.5,
    });
    return { geo: g, mat: m };
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.025;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.08;
  });

  return <points ref={ref} geometry={geo} material={mat} />;
}

// ---------- Canvas ----------
export default function HeroScene({
  mouseX,
  mouseY,
}: {
  mouseX: React.MutableRefObject<number>;
  mouseY: React.MutableRefObject<number>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 42 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true, antialias: true }}
    >
      {/* Lighting: editorial fashion-shoot feel */}
      <ambientLight intensity={0.12} color="#f5f1ea" />
      {/* Key light: crisp top-right warm white */}
      <spotLight
        position={[3, 5, 3]}
        intensity={6}
        color="#fff8f0"
        angle={0.35}
        penumbra={0.9}
        decay={2}
      />
      {/* Accent: orange glow from lower-left */}
      <spotLight
        position={[-3, -2, 2]}
        intensity={3}
        color="#ff4500"
        angle={0.5}
        penumbra={1}
        decay={2}
      />
      {/* Gold rim from behind */}
      <pointLight position={[0, 0, -2]} intensity={1.2} color="#c9a84c" />
      {/* Soft fill */}
      <pointLight position={[0, 3, 1]} intensity={0.6} color="#e8e2d5" />

      <FabricMesh mouseX={mouseX} mouseY={mouseY} />
      <GoldenHoop />
      <GoldenHoop2 />
      <Particles />
    </Canvas>
  );
}
