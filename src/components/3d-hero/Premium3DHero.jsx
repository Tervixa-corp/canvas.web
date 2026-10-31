import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Html,
  Environment,
  ContactShadows,
  useGLTF,
  Text,
  useScroll,
  ScrollControls
} from '@react-three/drei';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

// Custom shader for premium film grain effect
const filmGrainShader = {
  uniforms: {
    tDiffuse: { value: null },
    time: { value: 0 },
    intensity: { value: 0.03 },
    resolution: { value: new THREE.Vector2() }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float time;
    uniform float intensity;
    uniform vec2 resolution;
    varying vec2 vUv;

    float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
    }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);

      // Film grain
      float grain = random(vUv * resolution + time) * 2.0 - 1.0;
      color.rgb += grain * intensity;

      // Subtle vignette
      vec2 center = vUv - 0.5;
      float vignette = 1.0 - dot(center, center) * 0.3;
      color.rgb *= vignette;

      gl_FragColor = color;
    }
  `
};

// Premium 3D Scene Component
function Premium3DScene({ scrollProgress, pointer, isActive }) {
  const groupRef = useRef();
  const heroRef = useRef();
  const ringRef = useRef();
  const particleRefs = useRef([]);
  const timeRef = useRef(0);

  // Animation loop
  useFrame((state, delta) => {
    if (!isActive) return;

    timeRef.current += delta;
    const time = timeRef.current;
    const progress = scrollProgress.current || 0;
    const pointerPos = pointer.current || { x: 0, y: 0 };

    // Morphing hero geometry based on scroll
    if (heroRef.current) {
      const morphProgress = progress * Math.PI;
      heroRef.current.rotation.x = Math.sin(morphProgress * 0.5) * 0.3;
      heroRef.current.rotation.y = Math.sin(morphProgress * 0.3) * 0.5;
      heroRef.current.position.y = Math.sin(time * 0.5) * 0.2;
      heroRef.current.scale.setScalar(1 + Math.sin(time * 0.3) * 0.05);
    }

    // Ring animation
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(time * 0.2) * 0.2;
      ringRef.current.rotation.y = time * 0.1;
      ringRef.current.rotation.z = Math.cos(time * 0.15) * 0.1;
    }

    // Particle system
    particleRefs.current.forEach((particle, i) => {
      if (particle) {
        const angle = (i / particleRefs.current.length) * Math.PI * 2 + time * 0.3;
        const radius = 3 + Math.sin(time * 0.2 + i) * 0.5;
        particle.position.x = Math.cos(angle) * radius;
        particle.position.y = Math.sin(angle * 1.3) * radius * 0.7;
        particle.position.z = Math.sin(angle * 0.7) * radius * 0.5;
        particle.scale.setScalar(0.5 + Math.sin(time * 2 + i) * 0.2);
      }
    });

    // Pointer interaction
    if (groupRef.current) {
      groupRef.current.rotation.x += (pointerPos.y * 0.1 - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (pointerPos.x * 0.1 - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ambient particles */}
      <ParticleSystem ref={particleRefs} count={50} />

      {/* Main hero geometry - morphing torus knot */}
      <mesh
        ref={heroRef}
        castShadow
        receiveShadow
        position={[0, 0, -1]}
      >
        <torusKnotGeometry args={[1.5, 0.4, 100, 16, 2, 3]} />
        <meshPhysicalMaterial
          color="#00d4aa"
          metalness={0.8}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transmission={0.3}
          thickness={0.5}
          ior={1.5}
        />
      </mesh>

      {/* Floating ring */}
      <mesh ref={ringRef} position={[0, 2, -2]} castShadow>
        <torusGeometry args={[2.5, 0.05, 16, 100]} />
        <meshPhysicalMaterial
          color="#ff6b35"
          metalness={0.9}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Orbital spheres */}
      <OrbitalSpheres count={8} radius={3.5} speed={0.3} />

      {/* Ground plane with contact shadows */}
      <ContactShadows opacity={0.3} scale={10} blur={2} far={10} />
    </group>
  );
}

// Particle system
function ParticleSystem({ count = 50, ref }) {
  const particles = useRef([]);
  const positions = useRef([]);

  useEffect(() => {
    const pts = [];
    const pos = [];
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.05, 8, 8),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color().setHSL(Math.random(), 0.8, 0.6),
          transparent: true,
          opacity: 0.6
        })
      );
      mesh.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      );
      pts.push(mesh);
      pos.push(mesh.position);
    }
    particles.current = pts;
    positions.current = pos;
    if (ref) ref.current = pts;
  }, [count]);

  return (
    <group>
      {particles.current.map((particle, i) => (
        <primitive key={i} object={particle} />
      ))}
    </group>
  );
}

// Orbital spheres
function OrbitalSpheres({ count = 8, radius = 3.5, speed = 0.3 }) {
  const spheres = useRef([]);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    spheres.current.forEach((sphere, i) => {
      if (sphere) {
        const angle = (i / count) * Math.PI * 2 + time * speed;
        sphere.position.x = Math.cos(angle) * radius;
        sphere.position.z = Math.sin(angle) * radius;
        sphere.position.y = Math.sin(time * 0.5 + i) * 0.5;
        sphere.rotation.y += delta;
      }
    });
  });

  return (
    <group>
      {[...Array(count)].map((_, i) => (
        <mesh key={i} castShadow>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshPhysicalMaterial
            color={new THREE.Color().setHSL(i / count, 0.7, 0.5)}
            metalness={0.7}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// Scroll progress context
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

    // Track scroll progress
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
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 1.5]}
        shadows
        toneMapping={THREE.ACESFilmicToneMapping}
        toneMappingExposure={1.2}
      >
        {/* Environment & Lighting */}
        <Environment
          preset="city"
          background={false}
          resolution={256}
        />
        <ambientLight intensity={0.3} color="#c6ffed" />
        <directionalLight
          position={[5, 10, 7]}
          intensity={2}
          color="#ffffff"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-5, 5, -5]} intensity={1} color="#00d4aa" />
        <spotLight
          position={[0, 10, 5]}
          angle={0.3}
          penumbra={1}
          intensity={2}
          castShadow
        />

        {/* 3D Scene */}
        <ScrollProgressContext.Provider value={scrollProgress}>
          <PointerContext.Provider value={pointer}>
            <Premium3DScene
              scrollProgress={scrollProgress}
              pointer={pointer}
              isActive={isActive}
            />
          </PointerContext.Provider>
        </ScrollProgressContext.Provider>

        {/* Contact shadows */}
        <ContactShadows
          opacity={0.4}
          scale={15}
          blur={2}
          far={10}
          color="#00d4aa"
        />
      </Canvas>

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
            transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 1s ease-out, transform 1s ease-out',
            transitionDelay: '0.5s'
          }}
        >
          {/* Scroll indicator */}
          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            style={{ marginBottom: '2rem' }}
          >
            <span style={{
              display: 'inline-block',
              animation: 'bounce 2s infinite',
              color: '#00d4aa',
              fontSize: '1.5rem'
            }}>↓</span>
            <p style={{
              marginTop: '0.5rem',
              fontSize: '0.85rem',
              color: 'rgba(255,255,255,0.5)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em'
            }}>Scroll to explore</p>
          </motion.div>

          {/* Title */}
          <motion.h1
            style={{
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              fontWeight: '800',
              lineHeight: '1.1',
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #ffffff 0%, #00d4aa 50%, #ff6b35 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.03em'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            style={{
              fontSize: 'clamp(1.25rem, 3vw, 2rem)',
              color: 'rgba(255,255,255,0.7)',
              marginBottom: '2.5rem',
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: '1.6'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {subtitle}
          </motion.p>

          {/* CTA */}
          <motion.a
            href={ctaHref}
            style={{
              pointerEvents: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem 2.5rem',
              background: 'linear-gradient(135deg, #00d4aa 0%, #00a8ff 100%)',
              color: '#050507',
              fontSize: '1.1rem',
              fontWeight: '600',
              borderRadius: '50px',
              textDecoration: 'none',
              boxShadow: '0 10px 40px rgba(0, 212, 170, 0.4)',
              transition: 'all 0.3s ease'
            }}
            whileHover={{
              scale: 1.05,
              y: -3,
              boxShadow: '0 20px 60px rgba(0, 212, 170, 0.6)'
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {ctaText}
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              ↗
            </motion.span>
          </motion.a>

          {/* Stats */}
          <motion.div
            className="hero-stats"
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '3rem',
              marginTop: '4rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(255,255,255,0.1)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <StatItem value="50+" label="Projects Delivered" />
            <StatItem value="98%" label="Client Satisfaction" />
            <StatItem value="30d" label="Care Included" />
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
          opacity: 0.03,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          animation: 'grain 8s steps(10) infinite',
          mixBlendMode: 'overlay'
        }}
      />

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -10%); }
          20% { transform: translate(-15%, 5%); }
          30% { transform: translate(7%, -25%); }
          40% { transform: translate(-5%, 25%); }
          50% { transform: translate(-15%, 10%); }
          60% { transform: translate(15%, 0%); }
          70% { transform: translate(0%, 15%); }
          80% { transform: translate(3%, 35%); }
          90% { transform: translate(-10%, 10%); }
        }
      `}</style>
    </div>
  );
}

function StatItem({ value, label }) {
  return (
    <div style={{ textAlign: 'center', minWidth: '120px' }}>
      <div style={{
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: '700',
        color: '#00d4aa',
        lineHeight: '1',
        marginBottom: '0.5rem'
      }}>
        {value}
      </div>
      <div style={{
        fontSize: '0.85rem',
        color: 'rgba(255,255,255,0.5)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      }}>
        {label}
      </div>
    </div>
  );
}

export default Premium3DHero;