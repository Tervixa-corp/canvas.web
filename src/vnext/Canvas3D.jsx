import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// The scene object: a faceted glass "keystone" around a stack of pages.
// Nothing here reads React state per frame — scroll and pointer feed refs.
const PAGES = 16;

function usePages() {
  return useMemo(
    () =>
      Array.from({ length: PAGES }, (_, i) => {
        const t = i / (PAGES - 1);
        return {
          id: i,
          baseY: (t - 0.5) * 0.62,
          hue: t,
          tilt: (i % 2 ? 1 : -1) * (0.02 + (i % 5) * 0.014),
          width: 1.14 - Math.abs(t - 0.5) * 0.16,
          depth: 0.74 - Math.abs(t - 0.5) * 0.1,
        };
      }),
    []
  );
}

function PageStack({ progress, pointer }) {
  const group = useRef(null);
  const pages = usePages();
  const materials = useMemo(
    () =>
      pages.map(
        (page) =>
          new THREE.MeshStandardMaterial({
            color: new THREE.Color().lerpColors(new THREE.Color('#f4f6fb'), new THREE.Color('#8f9bb3'), page.hue * 0.7),
            roughness: 0.28,
            metalness: 0.55,
            emissive: new THREE.Color('#1a2030'),
            emissiveIntensity: 0.35,
          })
      ),
    [pages]
  );
  useFrame((state) => {
    const p = progress.current;
    const t = state.clock.elapsedTime;
    if (!group.current) return;
    group.current.rotation.y = t * 0.12 + p * 0.9 + pointer.current.x * 0.22;
    group.current.rotation.x = -0.18 + p * 0.5 + pointer.current.y * 0.18;
    const children = group.current.children;
    for (let i = 0; i < children.length; i++) {
      const page = pages[i];
      const child = children[i];
      const spread = 0.35 + p * 5.4;
      const wave = Math.sin(t * 0.6 + page.id * 0.5) * 0.012;
      child.position.y = page.baseY * (1 + p * 3.4) + wave;
      child.position.x = Math.sin((page.id / PAGES) * Math.PI * 2 + p * 2.2) * p * 0.16;
      child.position.z = Math.cos((page.id / PAGES) * Math.PI * 2 + p * 2.2) * p * 0.1;
      child.rotation.z = page.tilt + p * page.tilt * 3.4 + Math.sin(t * 0.35 + page.id) * 0.006;
      child.rotation.y = -group.current.rotation.y;
      const scale = 0.9 + (1 - p) * 0.1;
      child.scale.setScalar(scale + spread * 0.002);
    }
  });
  return (
    <group ref={group}>
      {pages.map((page, i) => (
        <RoundedBox key={page.id} args={[page.width, 0.022, page.depth]} radius={0.011} smoothness={2} material={materials[i]} />
      ))}
    </group>
  );
}

function GlassKeystone({ progress, pointer }) {
  const mesh = useRef(null);
  const wire = useRef(null);
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#dbe4f2'),
        transmission: 0.92,
        thickness: 1.35,
        roughness: 0.16,
        metalness: 0,
        ior: 1.42,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        reflectivity: 0.6,
        flatShading: true,
        transparent: true,
        opacity: 0.94,
      }),
    []
  );
  useFrame((state) => {
    const p = progress.current;
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.045 - p * 0.7 + pointer.current.x * 0.12;
      mesh.current.rotation.x = t * 0.02 + p * 0.22 + pointer.current.y * 0.1;
      const s = 1 + Math.sin(t * 0.5) * 0.008 - p * 0.06;
      mesh.current.scale.setScalar(s);
    }
    if (wire.current) {
      wire.current.rotation.copy(mesh.current.rotation);
      wire.current.scale.copy(mesh.current.scale).multiplyScalar(1.002);
    }
  });
  return (
    <>
      <mesh ref={mesh} material={material}>
        <icosahedronGeometry args={[1.95, 1]} />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[1.952, 1]} />
        <meshBasicMaterial color="#9fb6d8" wireframe transparent opacity={0.09} />
      </mesh>
    </>
  );
}

function OrbitLine({ radius, tilt, speed, progress, opacity = 0.3 }) {
  const ref = useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * speed + progress.current * 1.4;
  });
  return (
    <group rotation={[tilt, 0, 0]}>
      <mesh ref={ref}>
        <torusGeometry args={[radius, 0.0045, 3, 160]} />
        <meshBasicMaterial color="#c8d6ea" transparent opacity={opacity} />
      </mesh>
    </group>
  );
}

function Dust({ progress }) {
  const points = useRef(null);
  const geometry = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 5;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);
  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.03 + progress.current * 0.6;
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.07) * 0.05;
  });
  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#b9c9e2" size={0.022} sizeAttenuation transparent opacity={0.42} depthWrite={false} />
    </points>
  );
}

function Rig({ progress, pointer }) {
  const { camera } = useThree();
  useFrame(() => {
    const p = progress.current;
    const targetZ = 6.55 - p * 1.9;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.position.x += (pointer.current.x * 0.32 - camera.position.x) * 0.06;
    camera.position.y += (-pointer.current.y * 0.24 - camera.position.y) * 0.06;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Canvas3DScene({ progress, pointer, active }) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      frameloop={active ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }}
      camera={{ position: [0, 0, 6.6], fov: 36, near: 0.1, far: 40 }}
      style={{ pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.setClearAlpha(0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
      }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={2.6} color="#eef4ff" />
      <directionalLight position={[-5, -2, 3]} intensity={1.5} color="#8fb0ff" />
      <pointLight position={[0, 0, -4]} intensity={12} color="#ffb98a" distance={14} />
      <spotLight position={[0, 6, 2]} angle={0.7} penumbra={1} intensity={26} color="#ffffff" distance={30} />
      <GlassKeystone progress={progress} pointer={pointer} />
      <PageStack progress={progress} pointer={pointer} />
      <OrbitLine radius={2.55} tilt={1.32} speed={0.06} progress={progress} opacity={0.26} />
      <OrbitLine radius={2.9} tilt={-0.42} speed={-0.04} progress={progress} opacity={0.16} />
      <OrbitLine radius={2.2} tilt={0.72} speed={0.09} progress={progress} opacity={0.12} />
      <Dust progress={progress} />
      <Rig progress={progress} pointer={pointer} />
    </Canvas>
  );
}
