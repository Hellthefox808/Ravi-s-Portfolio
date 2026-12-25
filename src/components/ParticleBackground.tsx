import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface StarTheme {
  core: string;
  outer: string;
  cosmos: string;
}

// Restrained midnight navy / ice-white / obsidian palettes across sections
const SECTION_THEMES: Record<string, StarTheme> = {
  terminal: { core: "#dce8ff", outer: "#1d4ed8", cosmos: "#04070d" },
  projects: { core: "#e2e8f0", outer: "#1e3a8a", cosmos: "#04070f" },
  security: { core: "#bfdbfe", outer: "#0f2957", cosmos: "#03060c" },
  datascience: { core: "#c7d2fe", outer: "#1e3a8a", cosmos: "#040710" },
  skills: { core: "#e0f2fe", outer: "#1d4ed8", cosmos: "#030712" },
  timeline: { core: "#f1f5f9", outer: "#1e293b", cosmos: "#04070d" },
  certificates: { core: "#dbeafe", outer: "#1e40af", cosmos: "#04060e" },
  contact: { core: "#e2e8f0", outer: "#1e3a8a", cosmos: "#04070d" },
};

function createStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.28, "rgba(226,232,240,0.75)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
  }
  return new THREE.CanvasTexture(canvas);
}

const tempCore = new THREE.Color();
const tempOuter = new THREE.Color();
const tempCosmos = new THREE.Color();
const tempColor = new THREE.Color();

export const ParticleBackground = React.memo(function ParticleBackground({
  activeTab,
}: {
  activeTab: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeTabRef = useRef(activeTab);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallViewport = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 4.4;

    const initialTheme = SECTION_THEMES[activeTabRef.current] ?? SECTION_THEMES.terminal!;
    tempCosmos.set(initialTheme.cosmos);
    scene.fog = new THREE.FogExp2(tempCosmos.getHex(), 0.11);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallViewport ? 1.5 : 2));

    const starTexture = createStarTexture();

    // Adaptive particle budget for steady 60fps across mobile & desktop
    const galaxyCount = prefersReducedMotion ? 5000 : isSmallViewport ? 11000 : 22000;
    const positions = new Float32Array(galaxyCount * 3);
    const currentColors = new Float32Array(galaxyCount * 3);
    const targetColors = new Float32Array(galaxyCount * 3);
    const radii = new Float32Array(galaxyCount);

    tempCore.set(initialTheme.core);
    tempOuter.set(initialTheme.outer);

    for (let i = 0; i < galaxyCount; i++) {
      const i3 = i * 3;
      const isCore = Math.random() < 0.3;
      const radius = isCore
        ? Math.pow(Math.random(), 1.9) * 1.6
        : 1.4 + Math.pow(Math.random(), 1.5) * 5.2;

      radii[i] = radius;
      const spin = radius * 1.2;
      const branch = (i % 2) * Math.PI;
      const spread = isCore ? 0.42 : 0.72;

      positions[i3] = Math.cos(branch + spin) * radius + Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spread;
      positions[i3 + 1] = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * (isCore ? 0.32 : 0.24);
      positions[i3 + 2] = Math.sin(branch + spin) * radius + Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spread;

      tempColor.copy(tempCore);
      if (!isCore) {
        const outerRatio = Math.min(1, (radius - 1.4) / 2.8);
        tempColor.lerp(tempOuter, outerRatio);
        if (radius > 4.2) {
          tempColor.lerp(tempCosmos, Math.min(0.85, (radius - 4.2) / 2.6));
        }
      }

      currentColors[i3] = tempColor.r;
      currentColors[i3 + 1] = tempColor.g;
      currentColors[i3 + 2] = tempColor.b;
      targetColors[i3] = tempColor.r;
      targetColors[i3 + 1] = tempColor.g;
      targetColors[i3 + 2] = tempColor.b;
    }

    const galaxyGeo = new THREE.BufferGeometry();
    galaxyGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    galaxyGeo.setAttribute("color", new THREE.BufferAttribute(currentColors, 3));

    const galaxyMat = new THREE.PointsMaterial({
      size: isSmallViewport ? 0.022 : 0.017,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      map: starTexture,
      transparent: true,
      opacity: 0.78,
    });

    const galaxyPoints = new THREE.Points(galaxyGeo, galaxyMat);
    galaxyPoints.rotation.x = 0.42;
    galaxyPoints.rotation.z = -0.18;
    scene.add(galaxyPoints);

    // Distant ambient starfield layer for depth parallax
    const farCount = prefersReducedMotion ? 1200 : isSmallViewport ? 2200 : 4000;
    const farPositions = new Float32Array(farCount * 3);
    for (let i = 0; i < farCount; i++) {
      const i3 = i * 3;
      const r = 10 + Math.random() * 26;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      farPositions[i3] = r * Math.sin(phi) * Math.cos(theta);
      farPositions[i3 + 1] = r * Math.cos(phi);
      farPositions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const farGeo = new THREE.BufferGeometry();
    farGeo.setAttribute("position", new THREE.BufferAttribute(farPositions, 3));
    const farMat = new THREE.PointsMaterial({
      size: 0.055,
      color: "#cbd5e1",
      map: starTexture,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    const farStars = new THREE.Points(farGeo, farMat);
    scene.add(farStars);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    // Render static frame when reduced motion is preferred
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      const handleReducedResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.render(scene, camera);
      };
      window.addEventListener("resize", handleReducedResize, { passive: true });
      return () => {
        window.removeEventListener("resize", handleReducedResize);
        canvas.removeEventListener("webglcontextlost", handleContextLost);
        galaxyGeo.dispose();
        galaxyMat.dispose();
        farGeo.dispose();
        farMat.dispose();
        starTexture.dispose();
        renderer.dispose();
      };
    }

    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };
    let scrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let lastTab = activeTabRef.current;
    let colorLerpRemaining = 0;
    let isTabHidden = document.hidden;
    let frameId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const handleVisibility = () => {
      isTabHidden = document.hidden;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (isTabHidden) return;

      const t = clock.getElapsedTime();

      if (activeTabRef.current !== lastTab) {
        lastTab = activeTabRef.current;
        const theme = SECTION_THEMES[lastTab] ?? SECTION_THEMES.terminal!;
        tempCore.set(theme.core);
        tempOuter.set(theme.outer);
        tempCosmos.set(theme.cosmos);
        for (let i = 0; i < galaxyCount; i++) {
          const i3 = i * 3;
          const r = radii[i] ?? 0;
          tempColor.copy(tempCore);
          if (r >= 1.4) {
            tempColor.lerp(tempOuter, Math.min(1, (r - 1.4) / 2.8));
            if (r > 4.2) {
              tempColor.lerp(tempCosmos, Math.min(0.85, (r - 4.2) / 2.6));
            }
          }
          targetColors[i3] = tempColor.r;
          targetColors[i3 + 1] = tempColor.g;
          targetColors[i3 + 2] = tempColor.b;
        }
        colorLerpRemaining = 45;
      }

      if (colorLerpRemaining > 0) {
        const attr = galaxyGeo.getAttribute("color") as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        for (let i = 0; i < arr.length; i++) {
          arr[i] = (arr[i] ?? 0) + ((targetColors[i] ?? 0) - (arr[i] ?? 0)) * 0.08;
        }
        attr.needsUpdate = true;
        colorLerpRemaining -= 1;
      }

      mouse.x += (targetMouse.x - mouse.x) * 0.04;
      mouse.y += (targetMouse.y - mouse.y) * 0.04;
      scrollY += (targetScrollY - scrollY) * 0.06;

      camera.position.x = mouse.x * 0.42;
      camera.position.y = mouse.y * 0.28 - scrollY * 0.0009;
      camera.position.z = 4.4 + Math.min(1.2, scrollY * 0.0003);
      camera.lookAt(scene.position);

      galaxyPoints.rotation.y = t * 0.015 + scrollY * 0.00018;
      galaxyPoints.rotation.x = 0.42 - mouse.y * 0.06;
      farStars.rotation.y = t * 0.003;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      galaxyGeo.dispose();
      galaxyMat.dispose();
      farGeo.dispose();
      farMat.dispose();
      starTexture.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglUnavailable) {
    return <div aria-hidden="true" className="static-starfield pointer-events-none fixed inset-0 z-0" />;
  }

  return (
    <div aria-hidden="true" className="static-starfield pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} id="dynamic-3d-galaxy-viewport" className="block h-full w-full" />
    </div>
  );
});
