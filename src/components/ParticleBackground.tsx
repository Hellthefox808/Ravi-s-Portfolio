import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Cohesive celestial color palettes for each active tab
const THEMES: Record<string, { core: string; nebula: string; cosmos: string }> = {
  terminal: { core: "#ff80bf", nebula: "#6b21a8", cosmos: "#030008" },
  "skills-hub": { core: "#f472b6", nebula: "#4c1d95", cosmos: "#04000b" },
  projects: { core: "#fbbf24", nebula: "#78350f", cosmos: "#0a0705" },
  galaxy: { core: "#ffffff", nebula: "#701a75", cosmos: "#0b0f19" },
  network: { core: "#22d3ee", nebula: "#0369a1", cosmos: "#020410" },
  security: { core: "#f43f5e", nebula: "#881337", cosmos: "#080205" },
  datascience: { core: "#818cf8", nebula: "#312e81", cosmos: "#02040b" },
  timeline: { core: "#34d399", nebula: "#064e3b", cosmos: "#011810" },
};

// Generates a soft-glowing spherical star texture dynamically to eliminate pixelated squares
function createStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1.0)");
    gradient.addColorStop(0.12, "rgba(255, 255, 255, 0.95)");
    gradient.addColorStop(0.3, "rgba(230, 242, 255, 0.45)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
  }
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Generates a fuzzy, feathered puff texture representing vast gaseous nebula clouds
function createNebulaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(255, 255, 255, 0.32)");
    gradient.addColorStop(0.22, "rgba(255, 255, 255, 0.16)");
    gradient.addColorStop(0.55, "rgba(255, 255, 255, 0.05)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
  }
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export const ParticleBackground = React.memo(function ParticleBackground({ activeTab }: { activeTab: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // References for color states and animations
  const activeTabRef = useRef<string>(activeTab);
  const galaxyCurrentColorsRef = useRef<Float32Array | null>(null);
  const galaxyTargetColorsRef = useRef<Float32Array | null>(null);
  const galaxyRadiiRef = useRef<Float32Array | null>(null);
  const sparkleFlagsRef = useRef<Uint8Array | null>(null);

  const nebulaCurrentColorsRef = useRef<Float32Array | null>(null);
  const nebulaTargetColorsRef = useRef<Float32Array | null>(null);
  const nebulaRadiiRef = useRef<Float32Array | null>(null);



  useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // --- 1. SCENE, CAMERA & FOG SETUP ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.z = 4.2;

    const currentTheme = THEMES[activeTabRef.current] || THEMES.terminal;
    const colorCosmos = new THREE.Color(currentTheme.cosmos);

    // Initialize an elegant deep-space Exponential Fog to softly fade outer horizons
    scene.fog = new THREE.FogExp2(colorCosmos.getHex(), 0.12);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const starTexture = createStarTexture();
    const nebulaTexture = createNebulaTexture();

    const colorCore = new THREE.Color(currentTheme.core);
    const colorNebula = new THREE.Color(currentTheme.nebula);

    // --- 2. LAYER A: SWIRLING MILKY WAY GALAXY STARS ---
    const galaxyParticleCount = 55000;
    const galaxyPositions = new Float32Array(galaxyParticleCount * 3);
    const galaxyCurrentColors = new Float32Array(galaxyParticleCount * 3);
    const galaxyTargetColors = new Float32Array(galaxyParticleCount * 3);
    const galaxyRadii = new Float32Array(galaxyParticleCount);
    const sparkleFlags = new Uint8Array(galaxyParticleCount);

    for (let i = 0; i < galaxyParticleCount; i++) {
      const i3 = i * 3;

      // Galaxy core vs arm distribution
      const isCoreStar = Math.random() < 0.28;
      let radius = 0;

      if (isCoreStar) {
        // High density central core spherical ball
        radius = Math.pow(Math.random(), 2.0) * 1.5;
      } else {
        // Spiral arms distribution extending outwards
        radius = 1.3 + Math.pow(Math.random(), 1.5) * 5.2;
      }

      galaxyRadii[i] = radius;
      const spinAngle = radius * 1.25;
      const branchAngle = (i % 2) * Math.PI; // Two glowing spiral arms

      // Random offsets to provide natural dispersion
      const spreadX = isCoreStar ? 0.35 : 0.65;
      const spreadY = isCoreStar ? 0.35 : 0.22;
      const spreadZ = isCoreStar ? 0.35 : 0.65;

      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spreadX;
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spreadY;
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spreadZ;

      // Position along spiral arms
      const finalX = Math.cos(branchAngle + spinAngle) * radius + randomX;
      const finalY = randomY;
      const finalZ = Math.sin(branchAngle + spinAngle) * radius + randomZ;

      galaxyPositions[i3] = finalX;
      galaxyPositions[i3 + 1] = finalY;
      galaxyPositions[i3 + 2] = finalZ;

      // Base star color selection
      let starColor = colorCore.clone();

      // Check if star lies within the signature Dark Dust Rift/Lane of the Milky Way
      const inDustRift =
        radius > 0.4 &&
        radius < 3.8 &&
        Math.abs(Math.sin(branchAngle + spinAngle * 0.95) * 0.38 - randomX) < 0.22 &&
        Math.abs(randomY) < 0.12;

      if (inDustRift) {
        // Dark rifts absorb light. We paint them with near-black color.
        // In Additive Blending, this creates a gorgeous negative-space canyon.
        starColor.set("#0d0510");
      } else if (isCoreStar) {
        // High temp central core is bright warm golden/white-pink
        starColor.lerp(new THREE.Color("#fff7ed"), 0.45);
      } else {
        // Arm colors transition from bright nebula hues to deep space colors
        if (radius < 3.2) {
          starColor.lerp(colorNebula, (radius - 1.3) / 1.9);
        } else {
          starColor.lerp(colorNebula, 1);
          starColor.lerp(colorCosmos, Math.min(1, (radius - 3.2) / 3.3));
        }
      }

      // 6% of stars sparkles with intense multi-frequency brightness
      const isSparkle = Math.random() > 0.94;
      sparkleFlags[i] = isSparkle ? 1 : 0;
      if (isSparkle && !inDustRift) {
        starColor.set("#ffffff");
      }

      galaxyCurrentColors[i3] = starColor.r;
      galaxyCurrentColors[i3 + 1] = starColor.g;
      galaxyCurrentColors[i3 + 2] = starColor.b;

      galaxyTargetColors[i3] = starColor.r;
      galaxyTargetColors[i3 + 1] = starColor.g;
      galaxyTargetColors[i3 + 2] = starColor.b;
    }

    galaxyCurrentColorsRef.current = galaxyCurrentColors;
    galaxyTargetColorsRef.current = galaxyTargetColors;
    galaxyRadiiRef.current = galaxyRadii;
    sparkleFlagsRef.current = sparkleFlags;

    const galaxyGeometry = new THREE.BufferGeometry();
    galaxyGeometry.setAttribute("position", new THREE.BufferAttribute(galaxyPositions, 3));
    galaxyGeometry.setAttribute("color", new THREE.BufferAttribute(galaxyCurrentColors, 3));

    const galaxyMaterial = new THREE.PointsMaterial({
      size: 0.015,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      map: starTexture,
      transparent: true,
    });

    const galaxyStars = new THREE.Points(galaxyGeometry, galaxyMaterial);
    scene.add(galaxyStars);

    // --- 3. LAYER B: GASEOUS NEBULA DUST CLOUDS ---
    const nebulaParticleCount = 2500; // Increased count for extra volumetric mist density
    const nebulaPositions = new Float32Array(nebulaParticleCount * 3);
    const nebulaCurrentColors = new Float32Array(nebulaParticleCount * 3);
    const nebulaTargetColors = new Float32Array(nebulaParticleCount * 3);
    const nebulaRadii = new Float32Array(nebulaParticleCount);

    for (let i = 0; i < nebulaParticleCount; i++) {
      const i3 = i * 3;
      const radius = Math.random() * 7.5;
      nebulaRadii[i] = radius;

      const spinAngle = radius * 1.25;
      const branchAngle = (i % 2) * Math.PI;

      // Soft clouds have wider, cloudier dispersion
      const randomX = Math.pow(Math.random(), 2) * (Math.random() < 0.5 ? 1 : -1) * 1.35;
      const randomY = Math.pow(Math.random(), 2) * (Math.random() < 0.5 ? 1 : -1) * 0.55;
      const randomZ = Math.pow(Math.random(), 2) * (Math.random() < 0.5 ? 1 : -1) * 1.35;

      nebulaPositions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      nebulaPositions[i3 + 1] = randomY;
      nebulaPositions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

      let nebColor = colorCore.clone();
      if (radius < 2.5) {
        nebColor.lerp(colorNebula, radius / 2.5);
      } else {
        nebColor.lerp(colorNebula, 1);
        nebColor.lerp(colorCosmos, Math.min(1, (radius - 2.5) / 5.0));
      }

      nebulaCurrentColors[i3] = nebColor.r;
      nebulaCurrentColors[i3 + 1] = nebColor.g;
      nebulaCurrentColors[i3 + 2] = nebColor.b;

      nebulaTargetColors[i3] = nebColor.r;
      nebulaTargetColors[i3 + 1] = nebColor.g;
      nebulaTargetColors[i3 + 2] = nebColor.b;
    }

    nebulaCurrentColorsRef.current = nebulaCurrentColors;
    nebulaTargetColorsRef.current = nebulaTargetColors;
    nebulaRadiiRef.current = nebulaRadii;

    const nebulaGeometry = new THREE.BufferGeometry();
    nebulaGeometry.setAttribute("position", new THREE.BufferAttribute(nebulaPositions, 3));
    nebulaGeometry.setAttribute("color", new THREE.BufferAttribute(nebulaCurrentColors, 3));

    const nebulaMaterial = new THREE.PointsMaterial({
      size: 1.8, // Reduced from 2.4 to be softer
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      map: nebulaTexture,
      transparent: true,
      opacity: 0.15, // Extremely faint and subtle to look beautiful and comfortable
    });

    const nebulaGas = new THREE.Points(nebulaGeometry, nebulaMaterial);
    scene.add(nebulaGas);

    // --- 4. LAYER C: DISTANT BACKGROUND STARFIELD ---
    const distantParticleCount = 15000;
    const distantPositions = new Float32Array(distantParticleCount * 3);
    const distantColors = new Float32Array(distantParticleCount * 3);

    for (let i = 0; i < distantParticleCount; i++) {
      const i3 = i * 3;

      // Uniformly distribute in an outer cosmic sphere shell (radius 18 to 35)
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 18.0 + Math.random() * 17.0;

      distantPositions[i3] = r * Math.sin(phi) * Math.cos(theta);
      distantPositions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      distantPositions[i3 + 2] = r * Math.cos(phi);

      // Distant stars astronomical spectrum (crisp white, soft indigo, pale gold)
      const colorRand = Math.random();
      if (colorRand > 0.84) {
        // Soft astronomical blue
        distantColors[i3] = 0.72;
        distantColors[i3 + 1] = 0.85;
        distantColors[i3 + 2] = 1.0;
      } else if (colorRand > 0.72) {
        // Warm pale yellow
        distantColors[i3] = 1.0;
        distantColors[i3 + 1] = 0.94;
        distantColors[i3 + 2] = 0.78;
      } else {
        // Pure high brightness white
        distantColors[i3] = 0.95;
        distantColors[i3 + 1] = 0.95;
        distantColors[i3 + 2] = 0.95;
      }
    }

    const distantGeometry = new THREE.BufferGeometry();
    distantGeometry.setAttribute("position", new THREE.BufferAttribute(distantPositions, 3));
    distantGeometry.setAttribute("color", new THREE.BufferAttribute(distantColors, 3));

    const distantMaterial = new THREE.PointsMaterial({
      size: 0.007, // Intentionally tiny to represent extreme astronomical distance
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      map: starTexture,
      transparent: true,
      opacity: 0.5, // Soften background stars for perfect comfort
    });

    const distantStars = new THREE.Points(distantGeometry, distantMaterial);
    scene.add(distantStars);

    // --- 5. LAYER D: COSMIC SUPERGIANTS (FOREGROUND DEPTH LANDMARKS) ---
    const supergiantCount = 100;
    const supergiantPositions = new Float32Array(supergiantCount * 3);
    const supergiantColors = new Float32Array(supergiantCount * 3);
    const supergiantSpeeds = new Float32Array(supergiantCount);
    const supergiantRadii = new Float32Array(supergiantCount);

    for (let i = 0; i < supergiantCount; i++) {
      const i3 = i * 3;

      // Distributed in a spherical volume relatively close to create depth cues (radius 2.0 to 7.0)
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.0 + Math.random() * 5.0;

      supergiantRadii[i] = r;
      supergiantPositions[i3] = r * Math.sin(phi) * Math.cos(theta);
      supergiantPositions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      supergiantPositions[i3 + 2] = r * Math.cos(phi);

      // Star spectral classes: Majestic blue-white (O-class), Orange-red supergiant (M-class), Golden F-class
      const rand = Math.random();
      const color = new THREE.Color();
      if (rand > 0.7) {
        color.set("#38bdf8"); // Intense spectral blue
      } else if (rand > 0.4) {
        color.set("#fb923c"); // Vibrant orange-red giant
      } else {
        color.set("#fef08a"); // Glowing diamond pale gold
      }

      supergiantColors[i3] = color.r;
      supergiantColors[i3 + 1] = color.g;
      supergiantColors[i3 + 2] = color.b;
      supergiantSpeeds[i] = 0.4 + Math.random() * 1.6;
    }

    const supergiantGeometry = new THREE.BufferGeometry();
    supergiantGeometry.setAttribute("position", new THREE.BufferAttribute(supergiantPositions, 3));
    supergiantGeometry.setAttribute("color", new THREE.BufferAttribute(supergiantColors, 3));

    const supergiantMaterial = new THREE.PointsMaterial({
      size: 0.035, // Reduced from 0.08 to be much more subtle
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      map: starTexture,
      transparent: true,
      opacity: 0.3, // Soften foreground stars to prevent glare
    });

    const supergiantStars = new THREE.Points(supergiantGeometry, supergiantMaterial);
    scene.add(supergiantStars);

    // Initial gorgeous, realistic Milky Way diagonal tilt
    const defaultRotationX = 0.58;
    const defaultRotationZ = 0.62;

    galaxyStars.rotation.x = defaultRotationX;
    galaxyStars.rotation.z = defaultRotationZ;
    nebulaGas.rotation.x = defaultRotationX;
    nebulaGas.rotation.z = defaultRotationZ;
    distantStars.rotation.x = defaultRotationX;
    distantStars.rotation.z = defaultRotationZ;
    supergiantStars.rotation.x = defaultRotationX;
    supergiantStars.rotation.z = defaultRotationZ;



    // --- 7. ANIMATION & TRANSITION RENDERING LOOP ---
    const clock = new THREE.Clock();
    let animationFrameId: number;
    let lastTab = activeTabRef.current;

    function animate() {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Trigger seamless color morphing on activeTab change
      if (activeTabRef.current !== lastTab) {
        lastTab = activeTabRef.current;
        const nextTheme = THEMES[lastTab] || THEMES.terminal;
        const nextCore = new THREE.Color(nextTheme.core);
        const nextNebula = new THREE.Color(nextTheme.nebula);
        const nextCosmos = new THREE.Color(nextTheme.cosmos);

        // Update galaxy star targets
        const starsTargets = galaxyTargetColorsRef.current;
        const starsRadii = galaxyRadiiRef.current;
        const sparkles = sparkleFlagsRef.current;

        if (starsTargets && starsRadii && sparkles) {
          for (let i = 0; i < galaxyParticleCount; i++) {
            const i3 = i * 3;
            const r = starsRadii[i];
            const isCoreStar = r < 1.5;

            let starColor = nextCore.clone();

            const spinAngle = r * 1.25;
            const branchAngle = (i % 2) * Math.PI;
            const finalX = Math.cos(branchAngle + spinAngle) * r;
            const randomX = finalX - Math.cos(branchAngle + spinAngle) * r; // Reference offset

            const inDustRift =
              r > 0.4 &&
              r < 3.8 &&
              Math.abs(Math.sin(branchAngle + spinAngle * 0.95) * 0.38 - randomX) < 0.22;

            if (inDustRift) {
              starColor.set("#0d0510");
            } else if (isCoreStar) {
              starColor.lerp(new THREE.Color("#fff7ed"), 0.45);
            } else {
              if (r < 3.2) {
                starColor.lerp(nextNebula, (r - 1.3) / 1.9);
              } else {
                starColor.lerp(nextNebula, 1);
                starColor.lerp(nextCosmos, Math.min(1, (r - 3.2) / 3.3));
              }
            }

            if (sparkles[i] === 1 && !inDustRift) {
              starColor.set("#ffffff");
            }

            starsTargets[i3] = starColor.r;
            starsTargets[i3 + 1] = starColor.g;
            starsTargets[i3 + 2] = starColor.b;
          }
        }

        // Update nebula targets
        const nebTargets = nebulaTargetColorsRef.current;
        const nebRadii = nebulaRadiiRef.current;

        if (nebTargets && nebRadii) {
          for (let i = 0; i < nebulaParticleCount; i++) {
            const i3 = i * 3;
            const r = nebRadii[i];

            let nebColor = nextCore.clone();
            if (r < 2.5) {
              nebColor.lerp(nextNebula, r / 2.5);
            } else {
              nebColor.lerp(nextNebula, 1);
              nebColor.lerp(nextCosmos, Math.min(1, (r - 2.5) / 5.0));
            }

            nebTargets[i3] = nebColor.r;
            nebTargets[i3 + 1] = nebColor.g;
            nebTargets[i3 + 2] = nebColor.b;
          }
        }
      }

      // Smoothly morph scene exponential fog color to match current cosmos atmosphere
      if (scene.fog && scene.fog instanceof THREE.FogExp2) {
        const currentFogColor = scene.fog.color;
        const activeTheme = THEMES[activeTabRef.current] || THEMES.terminal;
        const targetFogColor = new THREE.Color(activeTheme.cosmos);
        currentFogColor.lerp(targetFogColor, 0.035);
      }

      // 1. Process Galaxy Stars Base Morph & Multi-Frequency Twinkling Scintillation
      const galaxyCurr = galaxyCurrentColorsRef.current;
      const galaxyTarg = galaxyTargetColorsRef.current;
      const sparkles = sparkleFlagsRef.current;

      if (galaxyCurr && galaxyTarg && sparkles) {
        const colorAttr = galaxyGeometry.getAttribute("color") as THREE.BufferAttribute;
        const colorArray = colorAttr.array as Float32Array;
        let needsUpdate = false;

        for (let i = 0; i < galaxyParticleCount; i++) {
          const i3 = i * 3;

          const deltaR = galaxyTarg[i3] - galaxyCurr[i3];
          const deltaG = galaxyTarg[i3 + 1] - galaxyCurr[i3 + 1];
          const deltaB = galaxyTarg[i3 + 2] - galaxyCurr[i3 + 2];

          // Morph colors slowly towards current target palette
          if (Math.abs(deltaR) > 0.0005 || Math.abs(deltaG) > 0.0005 || Math.abs(deltaB) > 0.0005) {
            galaxyCurr[i3] += deltaR * 0.035;
            galaxyCurr[i3 + 1] += deltaG * 0.035;
            galaxyCurr[i3 + 2] += deltaB * 0.035;
            needsUpdate = true;
          } else {
            galaxyCurr[i3] = galaxyTarg[i3];
            galaxyCurr[i3 + 1] = galaxyTarg[i3 + 1];
            galaxyCurr[i3 + 2] = galaxyTarg[i3 + 2];
          }

          // Shimmering twinkling effect for sparkles with varying frequencies
          let twinkle = 1.0;
          if (sparkles[i] === 1) {
            const freq = i % 3 === 0 ? 8.5 : i % 3 === 1 ? 4.0 : 2.0;
            twinkle = 0.22 + 0.78 * Math.sin(elapsedTime * freq + i * 1.5);
            needsUpdate = true;
          }

          colorArray[i3] = galaxyCurr[i3] * twinkle;
          colorArray[i3 + 1] = galaxyCurr[i3 + 1] * twinkle;
          colorArray[i3 + 2] = galaxyCurr[i3 + 2] * twinkle;
        }

        if (needsUpdate) {
          colorAttr.needsUpdate = true;
        }
      }

      // 2. Process Gaseous Nebula Color Morph & Ambient Volumetric Waves
      const nebCurr = nebulaCurrentColorsRef.current;
      const nebTarg = nebulaTargetColorsRef.current;

      if (nebCurr && nebTarg) {
        const nebColorAttr = nebulaGeometry.getAttribute("color") as THREE.BufferAttribute;
        const nebColorArray = nebColorAttr.array as Float32Array;
        let nebNeedsUpdate = false;

        for (let i = 0; i < nebulaParticleCount; i++) {
          const i3 = i * 3;

          const deltaR = nebTarg[i3] - nebCurr[i3];
          const deltaG = nebTarg[i3 + 1] - nebCurr[i3 + 1];
          const deltaB = nebTarg[i3 + 2] - nebCurr[i3 + 2];

          if (Math.abs(deltaR) > 0.0005 || Math.abs(deltaG) > 0.0005 || Math.abs(deltaB) > 0.0005) {
            nebCurr[i3] += deltaR * 0.035;
            nebCurr[i3 + 1] += deltaG * 0.035;
            nebCurr[i3 + 2] += deltaB * 0.035;
            nebNeedsUpdate = true;
          } else {
            nebCurr[i3] = nebTarg[i3];
            nebCurr[i3 + 1] = nebTarg[i3 + 1];
            nebCurr[i3 + 2] = nebTarg[i3 + 2];
          }

          // Ambient gaseous volumetric wave pulse to simulate dynamic expansion
          const pulse = 0.86 + 0.14 * Math.sin(elapsedTime * 0.65 + i * 0.15);

          nebColorArray[i3] = nebCurr[i3] * pulse;
          nebColorArray[i3 + 1] = nebCurr[i3 + 1] * pulse;
          nebColorArray[i3 + 2] = nebCurr[i3 + 2] * pulse;
        }

        nebColorAttr.needsUpdate = true;
      }

      // 3. Process Foreground Cosmic Supergiants Twinkles
      const sgColorAttr = supergiantGeometry.getAttribute("color") as THREE.BufferAttribute;
      const sgColorArray = sgColorAttr.array as Float32Array;
      for (let i = 0; i < supergiantCount; i++) {
        const i3 = i * 3;
        const speed = supergiantSpeeds[i];
        const pulse = 0.35 + 0.65 * Math.sin(elapsedTime * 2.2 * speed + i * 2.5);

        sgColorArray[i3] = supergiantColors[i3] * pulse;
        sgColorArray[i3 + 1] = supergiantColors[i3 + 1] * pulse;
        sgColorArray[i3 + 2] = supergiantColors[i3 + 2] * pulse;
      }
      sgColorAttr.needsUpdate = true;

      // 4. Advanced Interactive Camera Parallax & Dampened Sways
      // Deep space orbital drifting motions
      const driftX = Math.sin(elapsedTime * 0.08) * 0.035;
      const driftY = Math.cos(elapsedTime * 0.06) * 0.025;

      // Camera parallax position remains centered with subtle sways
      camera.position.x = driftX * 0.5;
      camera.position.y = driftY * 0.5;
      camera.lookAt(scene.position);

      // 5. Keplerian Sheared Rotations (Outer regions and different layers rotate at nested rates)
      // Stars rotate faster
      const galaxyRotationY = elapsedTime * 0.012;
      const galaxyRotationX = defaultRotationX + driftY;
      const galaxyRotationZ = defaultRotationZ + driftX;

      galaxyStars.rotation.y = galaxyRotationY;
      galaxyStars.rotation.x = galaxyRotationX;
      galaxyStars.rotation.z = galaxyRotationZ;

      // Gaseous nebulas rotate slower, producing shearing depth waves
      const nebulaRotationY = elapsedTime * 0.007;
      const nebulaRotationX = defaultRotationX + driftY;
      const nebulaRotationZ = defaultRotationZ + driftX;

      nebulaGas.rotation.y = nebulaRotationY;
      nebulaGas.rotation.x = nebulaRotationX;
      nebulaGas.rotation.z = nebulaRotationZ;

      // Foreground supergiants drift uniquely
      const supergiantRotationY = elapsedTime * 0.009;
      const supergiantRotationX = defaultRotationX + driftY;
      const supergiantRotationZ = defaultRotationZ + driftX;

      supergiantStars.rotation.y = supergiantRotationY;
      supergiantStars.rotation.x = supergiantRotationX;
      supergiantStars.rotation.z = supergiantRotationZ;

      // Distant background starfield rotates 10x slower to form amazing cosmic parallax
      distantStars.rotation.y = elapsedTime * 0.0012;
      distantStars.rotation.x = defaultRotationX + driftY * 0.15;
      distantStars.rotation.z = defaultRotationZ + driftX * 0.15;

      renderer.render(scene, camera);
    }

    animate();

    // --- 8. RESPONSIVE RESIZE ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    // --- 9. MEMORY CLEANUP LIFECYCLE ---
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      // Explicitly dispose of geometries, materials, textures, and renderer
      galaxyGeometry.dispose();
      galaxyMaterial.dispose();

      nebulaGeometry.dispose();
      nebulaMaterial.dispose();

      distantGeometry.dispose();
      distantMaterial.dispose();

      supergiantGeometry.dispose();
      supergiantMaterial.dispose();

      starTexture.dispose();
      nebulaTexture.dispose();

      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-screen h-screen overflow-hidden z-0 pointer-events-none"
    >
      <canvas
        ref={canvasRef}
        id="dynamic-3d-galaxy-viewport"
        className="block w-full h-full bg-transparent"
      />
    </div>
  );
});
