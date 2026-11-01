"use client";

import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { Html, Environment, ContactShadows, shaderMaterial } from '@react-three/drei';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);
extend({ THREE });

interface CarouselItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  accent: string;
  description: string;
  url: string;
}

interface GlassyCoverflowCarouselProps {
  items: CarouselItem[];
  initialIndex?: number;
  autoPlay?: boolean;
  className?: string;
}

const DEMO_ITEMS = [
  {
    id: "lumiix",
    title: "LUMIIX",
    subtitle: "Gifting Catalogue",
    image: "https://lumiix.tervixa.in/og-image.jpg",
    accent: "#ff6b35",
    description: "A personal gift catalogue with bouquets, chocolate arrangements and photo keepsakes in one mobile-friendly experience.",
    url: "https://lumiix.tervixa.in/"
  },
  {
    id: "tervixa-canvas",
    title: "Canvas",
    subtitle: "Personal Web Studio",
    image: "https://canvas.tervixa.in/og-image.jpg",
    accent: "#00d4aa",
    description: "A personal web studio crafting websites with character. Thoughtful design, useful features and one person to bring it all together.",
    url: "https://canvas.tervixa.in/"
  },
  {
    id: "tervixa-forge",
    title: "Forge",
    subtitle: "Software & Systems",
    image: "https://forge.tervixa.in/og-image.jpg",
    accent: "#ff6b35",
    description: "Custom software, Android apps, and AI automation. Build. Innovate. Learn.",
    url: "https://forge.tervixa.in/"
  },
  {
    id: "tervixa",
    title: "Tervixa Corp",
    subtitle: "Brand Ecosystem",
    image: "https://tervixa.in/og-image.jpg",
    accent: "#006b50",
    description: "One studio. Four brands. One unified vision. Websites, software, media and creative projects.",
    url: "https://tervixa.in/"
  },
  {
    id: "wavemuzix",
    title: "WaveMuzix",
    subtitle: "Audio Platform",
    image: "https://wavemuzix.tervixa.in/og-image.jpg",
    accent: "#00a8ff",
    description: "An Android music experience with discovery, background playback, and a personal library. Find your frequency.",
    url: "https://wavemuzix.tervixa.in/"
  },
  {
    id: "rrr",
    title: "RRR Electricals",
    subtitle: "E-commerce Platform",
    image: "https://rrr-electricals.tervixa.in/og-image.jpg",
    accent: "#bc4227",
    description: "Electrical supplies and components e-commerce platform with streamlined ordering and inventory management.",
    url: "https://rrr-electricals.tervixa.in/"
  },
];

const CardShader = shaderMaterial(
  {
    time: 0,
    progress: 0,
    accentColor: new THREE.Color("#ff6b35"),
    backgroundColor: new THREE.Color("#0a0a0e"),
    foregroundColor: new THREE.Color("#ffffff"),
  },
  `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  `
    uniform float time;
    uniform float progress;
    uniform vec3 accentColor;
    uniform vec3 backgroundColor;
    uniform vec3 foregroundColor;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;

    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      vec3 u = i + f;
      return fract(sin(dot(u, vec3(12.9898, 78.233, 53.539))) * 43758.5453);
    }

    void main() {
      float progress = progress;
      float t = time + progress * 3.0;
      float r = length(vUv - 0.5) * 2.0;
      float angle = atan(vUv.y - 0.5, vUv.x - 0.5);

      vec3 color = vec3(0.05, 0.05, 0.07);

      // Glassmorphism base
      float glass = smoothstep(0.0, 0.3, 1.0 - r);
      color = mix(color, vec3(0.08, 0.08, 0.1), glass * 0.5);

      // Subtle grid pattern
      float grid = step(0.98, fract(vUv.x * 20.0)) + step(0.98, fract(vUv.y * 20.0));
      color += grid * accentColor * 0.02 * (1.0 + progress * 0.5);

      // Animated scanlines
      float scanline = sin(vUv.y * 40.0 + time * 2.0) * 0.01;
      color += scanline * accentColor * 0.1;

      // Edge highlight
      float edge = 1.0 - smoothstep(0.9, 1.0, r);
      color += edge * accentColor * 0.15 * (1.0 + progress * 0.3);

      // Vignette
      float vignette = 1.0 - length(vUv - 0.5) * 0.8;
      color *= vignette;

      gl_FragColor = vec4(color, 1.0);
    }
  `
);

// 3D Poster Card Component
function PosterCard({ item, index, scrollProgress, time, isActive, onClick }: {
  item: CarouselItem;
  index: number;
  scrollProgress: React.MutableRefObject<number>;
  time: React.MutableRefObject<number>;
  isActive: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const rotationRef = useRef({ x: 0, y: 0, z: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0, z: 0 });

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const progress = scrollProgress.current || 0;

    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = Math.sin(t * 0.4 + index * 1.5) * 0.15;

      // Active card faces camera more directly
      if (isActive) {
        targetRotationRef.current.y = 0;
        targetRotationRef.current.x = 0;
      } else {
        // Non-active cards have slight rotation
        targetRotationRef.current.y = (index % 2 === 0 ? 1 : -1) * 0.15;
        targetRotationRef.current.x = Math.sin(t * 0.3 + index) * 0.05;
      }

      // Smooth rotation interpolation
      if (meshRef.current.rotation) {
        meshRef.current.rotation.x += (targetRotationRef.current.x - meshRef.current.rotation.x) * 0.05;
        meshRef.current.rotation.y += (targetRotationRef.current.y - meshRef.current.rotation.y) * 0.05;
      }

      // Scale based on active state
      const targetScale = isActive ? 1.15 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const accentColor = useMemo(() => new THREE.Color(item.accent), [item.accent]);

  return (
    <group ref={groupRef} onClick={onClick} onPointerOver={() => {}} style={{ cursor: 'pointer' }}>
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        position={[0, 0, 0]}
      >
        <planeGeometry args={[2.4, 3.6, 1, 1]} />
        <CardShader
          time={time.current}
          scrollProgress={scrollProgress.current || 0}
          accentColor={accentColor}
          backgroundColor={new THREE.Color("#0a0a0e")}
          foregroundColor={new THREE.Color("#ffffff")}
          side={THREE.DoubleSide}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Poster Image Overlay */}
      <Html
        position={[0, 0, 0.01]}
        style={{
          width: '240px',
          height: '360px',
          pointerEvents: 'none',
        }}
        className="poster-overlay"
      >
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '12px',
          overflow: 'hidden',
          background: `linear-gradient(180deg, ${item.accent}22 0%, transparent 50%)`,
          border: '1px solid rgba(255,255,255,0.1)',
          position: 'relative',
        }}>
          <div style={{
            width: '100%',
            height: '60%',
            background: `linear-gradient(180deg, ${item.accent}44 0%, ${item.accent}11 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{
              fontSize: '3rem',
              fontWeight: '800',
              color: item.accent,
              textShadow: `0 0 40px ${item.accent}80`,
              opacity: 0.8,
            }}>
              {item.id.charAt(0).toUpperCase()}
            </span>
          </div>
          <div style={{
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}>
            <h3 style={{
              margin: 0,
              fontSize: '1.1rem',
              fontWeight: '700',
              color: '#ffffff',
              lineHeight: 1.3,
            }}>
              {item.title}
            </h3>
            <p style={{
              margin: 0,
              fontSize: '0.75rem',
              color: 'rgba(255,255,255,0.6)',
              lineHeight: 1.4,
            }}>
              {item.subtitle}
            </p>
            <p style={{
              margin: '8px 0 0',
              fontSize: '0.7rem',
              color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.4,
            }}>
              {item.description.substring(0, 80)}...
            </p>
          </div>
        </div>
      </Html>

      {/* Accent Glow Ring */}
      <mesh position={[0, 0, -0.02]} scale={[1.05, 1.05, 1]}>
        <planeGeometry args={[2.5, 3.7, 1, 1]} />
        <meshPhysicalMaterial
          color={item.accent}
          metalness={0.8}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          emissive={item.accent}
          emissiveIntensity={0.3}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <ContactShadows opacity={0.3} scale={5} blur={2} far={5} color={item.accent} />
    </group>
  );
}

function CarouselViewport({ items, initialIndex = 0, autoPlay = false, className = "" }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, index: 0 });
  const scrollProgress = useRef(0);
  const timeRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);
  const autoPlayRef = useRef(autoPlay);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    function raf(time: number) {
      timeRef.current = time;
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  // Scroll progress from main page
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', (e) => {
      scrollProgress.current = e.progress;
    });

    return () => lenis.destroy();
  }, []);

  // Touch/Drag handlers
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    dragStartRef.current = { x: clientX, index: currentIndex };
    setIsDragging(true);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = dragStartRef.current.x - clientX;
    const threshold = 80;

    if (Math.abs(deltaX) > threshold) {
      const newIndex = Math.max(0, Math.min(items.length - 1,
        dragStartRef.current.index + (deltaX > 0 ? 1 : -1)
      ));
      if (newIndex !== currentIndex) {
        setCurrentIndex(newIndex);
        dragStartRef.current = { x: clientX, index: newIndex };
      }
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIndex(Math.max(0, currentIndex - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex(Math.min(items.length - 1, currentIndex + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, items.length]);

  // Auto-play
  useEffect(() => {
    if (!autoPlayRef.current) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay, items.length]);

  return (
    <div
      ref={viewportRef}
      className={cn("carousel-viewport", className)}
      style={{
        position: 'relative',
        width: '100%',
        height: '520px',
        overflow: 'hidden',
      }}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      <div
        style={{
          display: 'flex',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateX(-${currentIndex * (isMobile ? 300 : 380)}px)`,
          transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          gap: isMobile ? '20px' : '30px',
          padding: '0 20px',
        }}
      >
        {items.map((item, index) => (
          <CarouselCard
            key={item.id}
            item={item}
            index={index}
            scrollProgress={scrollProgress}
            time={timeRef}
            isActive={index === currentIndex}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      {/* Navigation Indicators */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '10px',
        zIndex: 10,
      }}>
        {items.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentIndex(index)}
            style={{
              width: index === currentIndex ? '28px' : '10px',
              height: '10px',
              borderRadius: '5px',
              border: 'none',
              background: index === currentIndex ? '#ff6b35' : 'rgba(255,255,255,0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      {!isMobile && (
        <>
          <motion.button
            onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            style={{
              position: 'absolute',
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(10,10,14,0.8)',
              backdropFilter: 'blur(20px)',
              color: '#ff6b35',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
              opacity: currentIndex === 0 ? 0.3 : 1,
              zIndex: 10,
              transition: 'all 0.3s ease',
            }}
            whileHover={{ scale: 1.1, background: 'rgba(255,107,53,0.2)' }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </motion.button>
          <motion.button
            onClick={() => setCurrentIndex(Math.min(items.length - 1, currentIndex + 1))}
            disabled={currentIndex === items.length - 1}
            style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(10,10,14,0.8)',
              backdropFilter: 'blur(20px)',
              color: '#ff6b35',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: currentIndex === items.length - 1 ? 'not-allowed' : 'pointer',
              opacity: currentIndex === items.length - 1 ? 0.3 : 1,
              zIndex: 10,
              transition: 'all 0.3s ease',
            }}
            whileHover={{ scale: 1.1, background: 'rgba(255,107,53,0.2)' }}
            whileTap={{ scale: 0.95 }}
            aria-label="Next"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </motion.button>
        </>
      }
    </div>
  );
}

function CarouselCard({ item, index, scrollProgress, time, isActive, onClick }: {
  item: CarouselItem;
  index: number;
  scrollProgress: React.MutableRefObject<number>;
  time: React.MutableRefObject<number>;
  isActive: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: '0 0 auto',
        width: isActive ? '380px' : '320px',
        height: isActive ? '500px' : '440px',
        position: 'relative',
        cursor: 'pointer',
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      animate={{
        opacity: isActive ? 1 : 0.7,
        scale: isActive ? 1 : 0.92,
      }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Card Background with Glassmorphism */}
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '20px',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(10,10,14,0.9) 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,107,53,0.2)',
        borderRadius: '20px',
        overflow: 'hidden',
        backdropFilter: 'blur(20px)',
        boxShadow: `
          0 20px 60px rgba(0,0,0,0.4),
          0 0 0 1px rgba(255,255,255,0.05) inset,
          ${isActive ? `0 0 60px ${item.accent}40` : 'none'}
        `,
        transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}>
        {/* Accent Glow at Top */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
          opacity: isActive ? 1 : 0.5,
        }} />

        {/* Image/Preview Area */}
        <div style={{
          position: 'relative',
          width: '100%',
          height: '55%',
          overflow: 'hidden',
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            background: `linear-gradient(180deg, ${item.accent}33 0%, ${item.accent}11 50%, transparent 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}>
            {/* Floating geometric shapes */}
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <motion.div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${item.accent}44, ${item.accent}11)`,
                  border: `1px solid ${item.accent}44`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  fontWeight: '800',
                  color: item.accent,
                }}
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                {item.title.charAt(0)}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div style={{
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}>
          <span style={{
            fontSize: '0.7rem',
            fontWeight: '600',
            color: item.accent,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            display: 'inline-block',
            padding: '4px 10px',
            background: `${item.accent}22`,
            borderRadius: '20px',
            width: 'fit-content',
          }}>
            {item.subtitle}
          </span>
          <motion.h3
            style={{
              margin: 0,
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#ffffff',
              lineHeight: 1.3,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {item.title}
          </motion.h3>
          <motion.p
            style={{
              margin: 0,
              fontSize: '0.9rem',
              color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.5,
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {item.description}
          </motion.p>

          {/* Accent Bar */}
          <motion.div
            style={{
              width: '60px',
              height: '3px',
              background: `linear-gradient(90deg, ${item.accent}, ${item.accent}00)`,
              borderRadius: '2px',
            }}
            initial={{ width: 0 }}
            animate={{ width: '60px' }}
            transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Hover/Active Glow */}
      <motion.div
        style={{
          position: 'absolute',
          inset: -2,
          borderRadius: '22px',
          background: `linear-gradient(135deg, ${item.accent}44, transparent, ${item.accent}22)`,
          borderRadius: '22px',
          zIndex: -1,
          filter: 'blur(20px)',
          opacity: isActive || hovered ? 0.5 : 0,
        }}
        animate={{ opacity: isActive || hovered ? 0.5 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
}

export function GlassyCoverflowCarousel({
  items = DEMO_ITEMS,
  initialIndex = 0,
  autoPlay = false,
  className = "",
}: GlassyCoverflowCarouselProps) {
  return (
    <section className={cn("glassy-coverflow-carousel-section", className)} style={{ position: 'relative' }}>
      <div className="wrap" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
        {/* Section Header */}
        <motion.div
          className="carousel-header"
          style={{
            textAlign: 'center',
            marginBottom: '48px',
            paddingTop: '20px',
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.span
            style={{
              display: 'inline-block',
              fontSize: '0.85rem',
              fontWeight: '600',
              color: '#ff6b35',
              textTransform: 'uppercase',
              letterSpacing: '0.3em',
              marginBottom: '12px',
              display: 'block',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Our Digital Ecosystem
          </motion.span>
          <motion.h2
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: '800',
              lineHeight: 1.1,
              marginBottom: '16px',
              background: 'linear-gradient(135deg, #ffffff 0%, #ff6b35 50%, #ffd93d 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.03em',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Digital Experiences<br />We've Crafted
          </motion.h2>
          <motion.p
            style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
              color: 'rgba(255,255,255,0.6)',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Six digital experiences. One unified vision. From a personal gift catalogue to an Android music platform,
            every project reflects our commitment to craft and care.
          </motion.p>
        </motion.div>

        {/* Carousel */}
        <CarouselViewport
          items={items}
          initialIndex={initialIndex}
          autoPlay={autoPlay}
          className="carousel-container"
        />
      </div>

      <style jsx>{`
        .glassy-coverflow-carousel-section {
          position: relative;
          padding: 80px 0 100px;
          background: linear-gradient(180deg, transparent 0%, rgba(255, 107, 53, 0.02) 50%, transparent 100%);
        }
        .carousel-header {
          margin-bottom: 3rem;
        }
        .carousel-container {
          position: relative;
        }
        .carousel-viewport {
          width: 100%;
        }
      `}
      </style>
    </section>
  );
}

export default GlassyCoverflowCarousel;