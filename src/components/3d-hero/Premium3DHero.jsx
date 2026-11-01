import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber';
import {
  Html,
  Environment,
  ContactShadows,
  useGLTF,
  Text,
  useScroll,
  ScrollControls,
  shaderMaterial
} from '@react-three/drei';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

extend({ THREE });

// Custom Film Grain Shader Material
const FilmGrainMaterial = shaderMaterial(
  {
    tDiffuse: null,
    time: 0,
    intensity: 0.03,
    resolution: new THREE.Vector2(1920, 1080),
    vignette: 0.3,
    chromaticAberration: 0.001,
  },
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  `
    uniform sampler2D tDiffuse;
    uniform float time;
    uniform float intensity;
    uniform vec2 resolution;
    uniform float vignette;
    uniform float chromaticAberration;
    varying vec2 vUv;

    float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
    }

    float noise(vec2 st) {
      vec2 i = floor(st);
      vec2 f = fract(st);
      float a = random(i);
      float b = random(i + vec2(1.0, 0.0));
      float c = random(i + vec2(0.0, 1.0));
      float d = random(i + vec2(1.0, 1.0));
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
    }

    void main() {
      vec2 uv = vUv;

      // Chromatic aberration
      vec2 center = uv - 0.5;
      float dist = length(center);
      float ca = dist * chromaticAberration;

      vec4 color = texture2D(tDiffuse, uv);

      // Film grain
      float grain = (noise(uv * resolution * 0.5 + time * 0.1) - 0.5) * 2.0;
      color.rgb += grain * intensity;

      // Vignette
      float vig = 1.0 - dist * vignette;
      color.rgb *= vig;

      // Subtle scanlines
      float scanline = sin(uv.y * resolution.y * 0.5 + time * 50.0) * 0.02;
      color.rgb += scanline;

      gl_FragColor = color;
    }
  `
);

// Custom Morphing Geometry Shader
const MorphMaterial = shaderMaterial(
  {
    time: 0,
    progress: 0,
    colorA: new THREE.Color('#00d4aa'),
    colorB: new THREE.Color('#00a8ff'),
    colorC: new THREE.Color('#ff6b35'),
    morphFactor: 0,
  },
  `
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec2 vUv;
    uniform float time;
    uniform float progress;
    uniform float morphFactor;

    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      vec3 u = i + f;
      return fract(sin(dot(u, vec3(12.9898, 78.233, 53.539))) * 43758.5453);
    }

    vec3 morph(vec3 pos, float factor) {
      float n = noise(pos * 2.0 + time * 0.3) * factor;
      return normalize(pos) * (1.0 + n * 0.3) * length(pos);
    }

    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
      vUv = uv;

      vec3 morphed = morph(position, morphFactor * sin(progress * 3.14159 + time * 0.5));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(morphed, 1.0);
    }
  `,
  `
    uniform float time;
    uniform float progress;
    uniform vec3 colorA;
    uniform vec3 colorB;
    uniform vec3 colorC;
    uniform float morphFactor;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec2 vUv;

    float fresnel(vec3 viewDir, vec3 normal, float power) {
      return pow(1.0 - max(dot(viewDir, normal), 0.0), power);
    }

    void main() {
      vec3 viewDir = normalize(-vPosition);
      float f = fresnel(viewDir, vNormal, 3.0);

      // Color blending based on position and progress
      float h = vUv.x + progress * 0.5;
      vec3 color = mix(colorA, colorB, sin(h * 3.14159 * 2.0) * 0.5 + 0.5);
      color = mix(color, colorC, progress * 0.3);

      // Add fresnel glow
      color += f * vec3(0.5, 0.3, 0.1) * morphFactor;

      // Emissive pulse
      float pulse = sin(time * 2.0 + vPosition.y * 5.0) * 0.1;
      color += pulse * colorC;

      gl_FragColor = vec4(color, 1.0);
    }
  `
);

// Custom Particle Shader for GPU particles
const ParticleShader = shaderMaterial(
  {
    time: 0,
    scrollProgress: 0,
    resolution: new THREE.Vector2(),
    colorA: new THREE.Color('#00d4aa'),
    colorB: new THREE.Color('#ff6b35'),
  },
  `
    attribute float size;
    attribute float delay;
    attribute vec3 startPos;
    varying float vDelay;
    varying vec3 vStartPos;
    varying float vSize;
    uniform float time;
    uniform float scrollProgress;

    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      vec3 u = i + f;
      return fract(sin(dot(u, vec3(12.9898, 78.233, 53.539))) * 43758.5453);
    }

    void main() {
      vDelay = delay;
      vStartPos = startPos;
      vSize = size;

      float t = time + delay;
      float progress = scrollProgress;

      // Orbital motion
      float angle = atan(startPos.x, startPos.z) + t * 0.2 + delay * 10.0;
      float radius = length(startPos.xz) + noise(vec3(startPos.x, t * 0.1, startPos.z)) * 0.5;

      // Scroll influence
      radius += progress * 2.0;

      vec3 pos = startPos;
      pos.x = cos(angle) * radius;
      pos.z = sin(angle) * radius;
      pos.y = sin(t * 0.5 + delay * 5.0) * 2.0 + progress * 3.0;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = size * (300.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  `
    varying float vDelay;
    varying vec3 vStartPos;
    varying float vSize;
    uniform float time;
    uniform float scrollProgress;
    uniform vec3 colorA;
    uniform vec3 colorB;

    void main() {
      float dist = length(gl_PointCoord - 0.5);
      if (dist > 0.5) discard;

      float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
      alpha *= 0.5 + 0.5 * sin(time * 3.0 + vDelay * 20.0);

      vec3 color = mix(colorA, colorB, vStartPos.y * 0.5 + 0.5);
      gl_FragColor = vec4(color, alpha * vSize);
    }
  `
);

// Custom Glitch Effect Shader
const GlitchMaterial = shaderMaterial(
  {
    tDiffuse: null,
    time: 0,
    glitchIntensity: 0,
    glitchFrequency: 0,
  },
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  `
    uniform sampler2D tDiffuse;
    uniform float time;
    uniform float glitchIntensity;
    uniform float glitchFrequency;
    varying vec2 vUv;

    float random(float x) {
      return fract(sin(x * 12.9898) * 43758.5453);
    }

    void main() {
      vec2 uv = vUv;
      vec4 color = texture2D(tDiffuse, uv);

      if (glitchIntensity > 0.0) {
        // Horizontal displacement
        float slice = floor(uv.y * glitchFrequency);
        float offset = random(slice + time * 10.0) - 0.5;
        offset *= glitchIntensity * 0.1;
        uv.x += offset;

        // RGB shift
        float r = texture2D(tDiffuse, uv + vec2(glitchIntensity * 0.01, 0.0)).r;
        float g = texture2D(tDiffuse, uv).g;
        float b = texture2D(tDiffuse, uv - vec2(glitchIntensity * 0.01, 0.0)).b;
        color.rgb = vec3(r, g, b);

        // Scanline glitch
        if (random(floor(uv.y * 100.0) + time * 5.0) < 0.01 * glitchIntensity) {
          color.rgb = vec3(1.0, 0.0, 1.0);
        }
      }

      gl_FragColor = color;
    }
  `
);

// Premium 3D Scene with Advanced Animations
function Premium3DScene({ scrollProgress, pointer, isActive, glitchIntensity }) {
  const groupRef = useRef();
  const heroRef = useRef();
  const ringRef = useRef();
  const particleSystemRef = useRef();
  const timeRef = useRef(0);

  const morphFactor = useRef(0);
  const targetMorphFactor = useRef(0);

  useFrame((state, delta) => {
    if (!isActive) return;

    timeRef.current += delta;
    const time = timeRef.current;
    const progress = scrollProgress.current || 0;
    const pointerPos = pointer.current || { x: 0, y: 0 };

    // Smooth morph factor interpolation
    targetMorphFactor.current = 0.5 + progress * 0.5 + Math.sin(time * 0.3) * 0.2;
    morphFactor.current += (targetMorphFactor.current - morphFactor.current) * 0.05;

    // Hero geometry morphing
    if (heroRef.current) {
      heroRef.current.rotation.x = Math.sin(time * 0.3 + progress * Math.PI) * 0.4;
      heroRef.current.rotation.y = Math.sin(time * 0.2 + progress * Math.PI * 0.5) * 0.6;
      heroRef.current.position.y = Math.sin(time * 0.5) * 0.3;
      heroRef.current.scale.setScalar(1 + Math.sin(time * 0.4) * 0.08);
    }

    // Ring animation
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(time * 0.15) * 0.3;
      ringRef.current.rotation.y = time * 0.08;
      ringRef.current.rotation.z = Math.cos(time * 0.12) * 0.15;
      ringRef.current.scale.setScalar(1 + Math.sin(time * 0.25) * 0.05);
    }

    // Particle system - handled by GPU shader

    // Pointer interaction with spring physics
    if (groupRef.current) {
      const targetX = pointerPos.x * 0.15;
      const targetY = pointerPos.y * 0.15;
      groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.04;
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {/* GPU Particle System */}
      <ParticleSystemGPU
        ref={particleSystemRef}
        count={500}
        scrollProgress={scrollProgress}
        time={timeRef.current}
      />

      {/* Main Hero Geometry - Morphing Torus Knot with Custom Shader */}
      <mesh
        ref={heroRef}
        castShadow
        receiveShadow
        position={[0, 0, -1]}
        geometry={new THREE.TorusKnotGeometry(1.5, 0.35, 200, 32, 3, 4)}
      >
        <MorphMaterial
          time={timeRef.current}
          progress={scrollProgress.current || 0}
          colorA={new THREE.Color('#00d4aa')}
          colorB={new THREE.Color('#00a8ff')}
          colorC={new THREE.Color('#ff6b35')}
          morphFactor={morphFactor.current}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Floating Ring with Emission */}
      <mesh ref={ringRef} position={[0, 2.5, -2]} castShadow>
        <torusGeometry args={[2.8, 0.08, 16, 200]} />
        <meshPhysicalMaterial
          color="#ff6b35"
          metalness={0.95}
          roughness={0.02}
          clearcoat={1}
          clearcoatRoughness={0.01}
          emissive="#ff6b35"
          emissiveIntensity={0.5}
          emissiveMap={null}
        />
      </mesh>

      {/* Outer Glow Ring */}
      <mesh position={[0, 2.5, -2.1]} castShadow>
        <torusGeometry args={[3.2, 0.04, 16, 100]} />
        <meshPhysicalMaterial
          color="#00d4aa"
          metalness={0.8}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          emissive="#00d4aa"
          emissiveIntensity={0.3}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Orbital Spheres with Trail Effect */}
      <OrbitalSpheresAdvanced count={12} radius={4} speed={0.25} time={timeRef.current} />

      {/* Floating Geometric Shards */}
      <GeometricShards count={20} time={timeRef.current} scrollProgress={scrollProgress.current || 0} />

      {/* Ground contact shadows */}
      <ContactShadows opacity={0.5} scale={20} blur={3} far={15} color="#00d4aa" />
    </group>
  );
}

// GPU Particle System
function ParticleSystemGPU({ count = 500, scrollProgress, time }) {
  const geometryRef = useRef();
  const materialRef = useRef();
  const pointsRef = useRef();

  useEffect(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const delays = new Float32Array(count);
    const startPositions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 2 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      startPositions[i * 3] = positions[i * 3];
      startPositions[i * 3 + 1] = positions[i * 3 + 1];
      startPositions[i * 3 + 2] = positions[i * 3 + 2];

      sizes[i] = 0.5 + Math.random() * 1.5;
      delays[i] = Math.random();
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('delay', new THREE.BufferAttribute(delays, 1));
    geometry.setAttribute('startPos', new THREE.BufferAttribute(startPositions, 3));

    geometryRef.current = geometry;
  }, [count]);

  useEffect(() => {
    const material = new ParticleShader({
      time: 0,
      scrollProgress: 0,
      colorA: new THREE.Color('#00d4aa'),
      colorB: new THREE.Color('#ff6b35'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: false,
    });
    materialRef.current = material;
  }, []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime;
      materialRef.current.uniforms.scrollProgress.value = scrollProgress.current || 0;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometryRef.current} material={materialRef.current} />
  );
}

// Advanced Orbital Spheres
function OrbitalSpheresAdvanced({ count = 12, radius = 4, speed = 0.25, time }) {
  const spheres = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    spheres.current.forEach((sphere, i) => {
      if (sphere) {
        const angle = (i / count) * Math.PI * 2 + t * speed;
        sphere.position.x = Math.cos(angle) * radius;
        sphere.position.z = Math.sin(angle) * radius;
        sphere.position.y = Math.sin(t * 0.4 + i * 0.5) * 1.5;
        sphere.rotation.x += 0.01;
        sphere.rotation.y += 0.02;
        sphere.scale.setScalar(0.8 + Math.sin(t * 1.5 + i) * 0.2);
      }
    });
  });

  return (
    <group>
      {[...Array(count)].map((_, i) => (
        <mesh key={i} castShadow ref={(el) => (spheres.current[i] = el)}>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshPhysicalMaterial
            color={new THREE.Color().setHSL(i / count, 0.7, 0.5)}
            metalness={0.85}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.03}
            emissive={new THREE.Color().setHSL(i / count, 0.8, 0.3)}
            emissiveIntensity={0.4}
            transmission={0.2}
            thickness={0.3}
            ior={1.5}
          />
        </mesh>
      ))}
    </group>
  );
}

// Geometric Shards
function GeometricShards({ count = 20, time, scrollProgress }) {
  const shards = useRef([]);

  useEffect(() => {
    const geometries = [
      () => new THREE.OctahedronGeometry(0.3, 0),
      () => new THREE.TetrahedronGeometry(0.4, 0),
      () => new THREE.BoxGeometry(0.3, 0.3, 0.3),
    ];
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    shards.current.forEach((shard, i) => {
      if (shard) {
        const baseRadius = 5 + (i / count) * 3;
        const angle = (i / count) * Math.PI * 2 + t * 0.15 + scrollProgress * Math.PI;
        shard.position.x = Math.cos(angle) * baseRadius;
        shard.position.z = Math.sin(angle) * baseRadius;
        shard.position.y = Math.sin(t * 0.3 + i) * 2;
        shard.rotation.x += 0.008;
        shard.rotation.y += 0.012;
        shard.rotation.z += 0.005;
        shard.scale.setScalar(0.7 + Math.sin(t + i) * 0.3);
      }
    });
  });

  return (
    <group>
      {[...Array(count)].map((_, i) => (
        <mesh key={i} castShadow ref={(el) => (shards.current[i] = el)}>
          <icosahedronGeometry args={[0.25, 0]} />
          <meshPhysicalMaterial
            color={new THREE.Color().setHSL((i / count) * 0.3 + 0.5, 0.8, 0.4)}
            metalness={0.9}
            roughness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.02}
            emissive={new THREE.Color().setHSL((i / count) * 0.3 + 0.5, 0.9, 0.2)}
            emissiveIntensity={0.6}
            transmission={0.4}
            thickness={0.5}
            ior={1.5}
          />
        </mesh>
      ))}
    </group>
  );
}

// Scroll Progress Context
const ScrollProgressContext = React.createContext({ current: 0 });
const PointerContext = React.createContext({ current: { x: 0, y: 0 } });

export function Premium3DHero({
  title = "Your Idea.",
  subtitle = "Made Real.",
  ctaText = "Let's Make Something",
  ctaHref = "#/signup",
  className = ""
}) {
  const canvasRef = useRef(null);
  const lenisRef = useRef(null);
  const scrollProgress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [glitchIntensity, setGlitchIntensity] = useState(0);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', (e) => {
      scrollProgress.current = e.progress;
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  // Track pointer
  useEffect(() => {
    const handleMove = (e) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      };
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Activate when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
        if (entry.isIntersecting) {
          setTimeout(() => setIsLoaded(true), 100);
        }
      },
      { threshold: 0.1 }
    );

    const canvas = canvasRef.current;
    if (canvas) observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  // Trigger glitch on scroll milestones
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const handleScroll = (e) => {
      const progress = e.progress;
      // Trigger glitch at 25%, 50%, 75%
      if (progress > 0.24 && progress < 0.26) setGlitchIntensity(1);
      else if (progress > 0.49 && progress < 0.51) setGlitchIntensity(1);
      else if (progress > 0.74 && progress < 0.76) setGlitchIntensity(1);
      else setGlitchIntensity(0);
    };

    lenis.on('scroll', handleScroll);
    return () => lenis.off('scroll', handleScroll);
  }, []);

  return (
    <div
      ref={canvasRef}
      className={`premium-3d-hero ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '800px',
        overflow: 'hidden',
        background: '#050507'
      }}
    >
      {/* Three.js Canvas */}
      <Canvas
        ref={canvasRef}
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
        }}
        dpr={[1, 1.5]}
        shadows
        toneMapping={THREE.ACESFilmicToneMapping}
        toneMappingExposure={1.25}
      >
        {/* Environment & Lighting */}
        <Environment
          preset="city"
          background={false}
          resolution={512}
        />
        <ambientLight intensity={0.2} color="#c6ffed" />
        <directionalLight
          position={[5, 15, 10]}
          intensity={3}
          color="#ffffff"
          castShadow
          shadow-mapSize-width={4096}
          shadow-mapSize-height={4096}
          shadow-camera-near={1}
          shadow-camera-far={50}
          shadow-camera-left={-15}
          shadow-camera-right={15}
          shadow-camera-top={15}
          shadow-camera-bottom={-15}
        />
        <pointLight position={[-5, 8, -5]} intensity={2} color="#00d4aa" distance={30} decay={1.5} />
        <pointLight position={[5, -5, 5]} intensity={1.5} color="#ff6b35" distance={25} decay={1.5} />
        <spotLight
          position={[0, 15, 5]}
          angle={0.4}
          penumbra={1}
          intensity={3}
          castShadow
          color="#ffffff"
        />

        {/* 3D Scene */}
        <ScrollProgressContext.Provider value={scrollProgress}>
          <PointerContext.Provider value={pointer}>
            <Premium3DScene
              scrollProgress={scrollProgress}
              pointer={pointer}
              isActive={isActive}
              glitchIntensity={glitchIntensity}
            />
          </PointerContext.Provider>
        </ScrollProgressContext.Provider>

        {/* Contact shadows */}
        <ContactShadows
          opacity={0.5}
          scale={25}
          blur={3}
          far={15}
          color="#00d4aa"
        />
      </Canvas>

      {/* Glitch Post-Processing Effect */}
      <div
        className="glitch-overlay"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 50,
          opacity: glitchIntensity,
          mixBlendMode: 'screen',
        }}
      />

      {/* Hero Content Overlay */}
      <div
        className="hero-content-overlay"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
          pointerEvents: 'none',
          padding: '2rem'
        }}
      >
        <div
          style={{
            pointerEvents: 'auto',
            maxWidth: '900px',
            textAlign: 'center',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(60px)',
            transition: 'opacity 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            transitionDelay: '0.3s'
          }}
        >
          {/* Scroll indicator with custom animation */}
          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.2, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ marginBottom: '2.5rem' }}
          >
            <motion.span
              style={{
                display: 'inline-block',
                color: '#00d4aa',
                fontSize: '2rem',
                fontWeight: '300'
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [1, 0.3, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              ↓
            </motion.span>
            <motion.p
              style={{
                marginTop: '1rem',
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.3em',
                fontWeight: '500'
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Scroll to explore
            </motion.p>
          </motion.div>

          {/* Title with split-line animation */}
          <motion.h1
            style={{
              fontSize: 'clamp(4rem, 10vw, 9rem)',
              fontWeight: '800',
              lineHeight: '1.05',
              marginBottom: '2rem',
              background: 'linear-gradient(135deg, #ffffff 0%, #00d4aa 30%, #00a8ff 60%, #ff6b35 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.04em',
              textShadow: '0 0 80px rgba(0, 212, 170, 0.3)'
            }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {title.split(' ').map((word, i) => (
              <span key={i} style={{ display: 'inline-block' }}>
                {word} {' '}
              </span>
            ))}
          </motion.h1>

          {/* Subtitle with gradient */}
          <motion.p
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              color: 'rgba(255,255,255,0.8)',
              marginBottom: '3rem',
              maxWidth: '700px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: '1.5',
              fontWeight: '300',
              letterSpacing: '0.01em'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {subtitle}
          </motion.p>

          {/* CTA with magnetic hover */}
          <motion.a
            href={ctaHref}
            style={{
              pointerEvents: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1.25rem 3rem',
              background: 'linear-gradient(135deg, #00d4aa 0%, #00a8ff 50%, #ff6b35 100%)',
              color: '#050507',
              fontSize: '1.25rem',
              fontWeight: '600',
              borderRadius: '100px',
              textDecoration: 'none',
              boxShadow: `
                0 20px 60px rgba(0, 212, 170, 0.4),
                0 0 0 1px rgba(255,255,255,0.1),
                inset 0 1px 0 rgba(255,255,255,0.2)
              `,
              transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              position: 'relative',
              overflow: 'hidden'
            }}
            whileHover={{
              scale: 1.08,
              y: -6,
              boxShadow: `
                0 30px 80px rgba(0, 212, 170, 0.6),
                0 0 0 1px rgba(255,255,255,0.2),
                inset 0 1px 0 rgba(255,255,255,0.3),
                0 0 100px rgba(0, 212, 170, 0.3)
              `
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span style={{ position: 'relative', zIndex: 1 }}>{ctaText}</span>
            <motion.span
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
              animate={{ x: [0, 8, 0], rotate: [0, 180, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              ↗
            </motion.span>
            {/* Shine effect */}
            <motion.div
              style={{
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                zIndex: 0
              }}
              animate={{ left: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.a>

          {/* Stats with counter animation */}
          <motion.div
            className="hero-stats"
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '4rem',
              marginTop: '5rem',
              paddingTop: '2.5rem',
              borderTop: '1px solid rgba(255,255,255,0.08)'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <StatItemAnimated value="50+" label="Projects Delivered" color="#00d4aa" delay={0} />
            <StatItemAnimated value="98%" label="Client Satisfaction" color="#00a8ff" delay={0.1} />
            <StatItemAnimated value="30d" label="Care Included" color="#ff6b35" delay={0.2} />
            <StatItemAnimated value="∞" label="Possibilities" color="#ffd93d" delay={0.3} />
          </motion.div>
        </div>
      </div>

      {/* Film grain overlay */}
      <div
        className="film-grain"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 100,
          opacity: 0.04,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          animation: 'grain 8s steps(12) infinite',
          mixBlendMode: 'overlay'
        }}
      />

      {/* Ambient radial gradients for depth */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '1200px',
          height: '1200px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(0, 212, 170, 0.08) 0%, rgba(0, 168, 255, 0.04) 40%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 5
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(255, 107, 53, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 5
        }}
      />

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-15px); }
          60% { transform: translateY(-7px); }
        }
        @keyframes grain {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          10% { transform: translate(-5%, -10%) rotate(1deg); }
          20% { transform: translate(-15%, 5%) rotate(-1deg); }
          30% { transform: translate(7%, -25%) rotate(0.5deg); }
          40% { transform: translate(-5%, 25%) rotate(-0.5deg); }
          50% { transform: translate(-15%, 10%) rotate(0deg); }
          60% { transform: translate(15%, 0%) rotate(1deg); }
          70% { transform: translate(0%, 15%) rotate(-1deg); }
          80% { transform: translate(3%, 35%) rotate(0.5deg); }
          90% { transform: translate(-10%, 10%) rotate(-0.5deg); }
        }
        @keyframes glitch {
          0%, 90%, 100% { transform: translateX(0); opacity: 0; }
          92% { transform: translateX(-5px); opacity: 1; }
          94% { transform: translateX(5px); opacity: 1; }
          96% { transform: translateX(-3px); opacity: 1; }
          98% { transform: translateX(3px); opacity: 1; }
        }
        .glitch-overlay {
          animation: glitch 0.1s infinite;
        }
      `}</style>
    </div>
  );
}

function StatItemAnimated({ value, label, color, delay }) {
  return (
    <motion.div
      style={{ textAlign: 'center', minWidth: '140px' }}
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.4 + delay, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          fontWeight: '800',
          color: color,
          lineHeight: '1',
          marginBottom: '0.75rem',
          textShadow: `0 0 40px ${color}80`,
          fontFamily: 'monospace'
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5 + delay, duration: 0.6, ease: 'back.out(1.7)' }}
      >
        {value}
      </motion.div>
      <motion.div
        style={{
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.4)',
          textTransform: 'uppercase',
          letterSpacing: '0.25em',
          fontWeight: '500'
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 + delay, duration: 0.8 }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}

export default Premium3DHero;