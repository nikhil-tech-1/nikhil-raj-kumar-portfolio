"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId = 0;

    try {
      const width = container.clientWidth || 460;
      const height = container.clientHeight || 460;
      const isMobile = window.innerWidth < 768;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 6.2;

      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
      scene.add(ambientLight);

      const blueLight = new THREE.PointLight(0x5865ff, 6, 20);
      blueLight.position.set(3.5, 3, 4);
      scene.add(blueLight);

      const purpleLight = new THREE.PointLight(0xa855f7, 5, 20);
      purpleLight.position.set(-3.5, -2.5, 3);
      scene.add(purpleLight);

      const cyanLight = new THREE.PointLight(0x00e5ff, 4, 20);
      cyanLight.position.set(0, 3.5, 2.5);
      scene.add(cyanLight);

      const coreGroup = new THREE.Group();
      scene.add(coreGroup);

      // 1. Floating Glass Icosahedron Sphere
      const glassGeo = new THREE.IcosahedronGeometry(1.38, 2);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x5865ff,
        emissive: 0x161a3b,
        roughness: 0.12,
        metalness: 0.25,
        transmission: 0.55,
        transparent: true,
        opacity: 0.85,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      });
      const glassSphere = new THREE.Mesh(glassGeo, glassMat);
      coreGroup.add(glassSphere);

      // 2. Inner Geometric Wireframe Core
      const wireGeo = new THREE.IcosahedronGeometry(1.52, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.38,
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      coreGroup.add(wireMesh);

      // 3. Glowing Neon Orbital Rings
      const ring1Geo = new THREE.TorusGeometry(2.15, 0.025, 16, 90);
      const ring1Mat = new THREE.MeshBasicMaterial({
        color: 0x5865ff,
        transparent: true,
        opacity: 0.85,
      });
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
      ring1.rotation.x = Math.PI / 3;
      ring1.rotation.y = Math.PI / 6;
      coreGroup.add(ring1);

      const ring2Geo = new THREE.TorusGeometry(2.45, 0.018, 16, 90);
      const ring2Mat = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.72,
      });
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2.rotation.x = -Math.PI / 3;
      ring2.rotation.z = Math.PI / 4;
      coreGroup.add(ring2);

      // 4. Orbiting Developer-Inspired Geometric Satellites
      const satellites: { mesh: THREE.Mesh; radius: number; speed: number; angle: number; yAmp: number }[] = [];
      const satGeo = new THREE.OctahedronGeometry(0.16, 0);
      const satColors = [0x00e5ff, 0xa855f7, 0x5865ff, 0x00e5ff];

      satColors.forEach((col, i) => {
        const satMat = new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: 0.65,
          roughness: 0.2,
          metalness: 0.7,
        });
        const mesh = new THREE.Mesh(satGeo, satMat);
        coreGroup.add(mesh);
        satellites.push({
          mesh,
          radius: 2.0 + (i % 2) * 0.45,
          speed: 0.45 + i * 0.14,
          angle: (i * Math.PI) / 2,
          yAmp: 0.55 + (i % 2) * 0.3,
        });
      });

      // 5. Interactive Particle Starfield
      const particleCount = isMobile ? 160 : 320;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0x00e5ff,
        size: 0.035,
        transparent: true,
        opacity: 0.7,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Mouse Parallax
      let mouseX = 0;
      let mouseY = 0;
      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 460;
        const h = container.clientHeight || 460;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      const clock = new THREE.Clock();

      const animate = () => {
        const elapsed = clock.getElapsedTime();

        if (!reducedMotion) {
          glassSphere.rotation.y = elapsed * 0.28;
          glassSphere.rotation.x = elapsed * 0.14;
          wireMesh.rotation.y = -elapsed * 0.2;
          wireMesh.rotation.z = elapsed * 0.12;

          ring1.rotation.z = elapsed * 0.35;
          ring2.rotation.y = -elapsed * 0.32;

          coreGroup.position.y = Math.sin(elapsed * 1.4) * 0.12;
          coreGroup.rotation.y += (mouseX * 0.38 - coreGroup.rotation.y) * 0.05;
          coreGroup.rotation.x += (mouseY * 0.25 - coreGroup.rotation.x) * 0.05;

          satellites.forEach((s) => {
            const a = s.angle + elapsed * s.speed;
            s.mesh.position.set(
              Math.cos(a) * s.radius,
              Math.sin(a * 1.3) * s.yAmp,
              Math.sin(a) * s.radius
            );
            s.mesh.rotation.x += 0.02;
            s.mesh.rotation.y += 0.03;
          });

          particles.rotation.y = elapsed * 0.04;
          particles.rotation.x = mouseY * 0.08;
        }

        renderer?.render(scene, camera);
        animationId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        glassGeo.dispose();
        glassMat.dispose();
        wireGeo.dispose();
        wireMat.dispose();
        ring1Geo.dispose();
        ring1Mat.dispose();
        ring2Geo.dispose();
        ring2Mat.dispose();
        satGeo.dispose();
        pGeo.dispose();
        pMat.dispose();
        renderer?.dispose();
      };
    } catch {
      setWebglFailed(true);
    }
  }, [reducedMotion]);

  if (webglFailed) {
    return (
      <div className="relative flex h-[340px] w-[340px] items-center justify-center rounded-full border border-electric/40 bg-electric/10 shadow-[0_0_80px_rgba(88,101,255,0.35)] sm:h-[420px] sm:w-[420px]">
        <div className="h-52 w-52 animate-pulse rounded-full border border-cyan/50 bg-gradient-to-br from-electric/30 via-neon/20 to-cyan/20 backdrop-blur-xl" />
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle 3D Back Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-electric/30 via-neon/25 to-cyan/20 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        ref={containerRef}
        aria-label="Interactive 3D futuristic developer sphere"
        className="relative h-[320px] w-[320px] cursor-grab active:cursor-grabbing sm:h-[440px] sm:w-[440px] lg:h-[480px] lg:w-[480px]"
      />
    </div>
  );
}

