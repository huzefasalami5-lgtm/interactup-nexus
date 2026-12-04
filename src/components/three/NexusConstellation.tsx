"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { CHAPTER_HUBS, ChapterHub } from "@/data/chapters";
import {
  CONTINENT_POLYGONS,
  INDIA_POLYGON,
  latLngToVec3,
  pointInPolygon,
} from "@/data/worldGeo";
import { MapPin, Users, Globe2, Pause, Play, LocateFixed, Sparkles } from "lucide-react";

const GLOBE_RADIUS = 2.02;

function rotationForLatLng(lat: number, lng: number): { x: number; y: number } {
  const [vx, vy, vz] = latLngToVec3(lat, lng, 1);
  const rotY = -Math.atan2(vx, vz);
  const rotX = Math.asin(Math.max(-0.9, Math.min(0.9, vy)));
  return { x: rotX, y: rotY };
}

export function NexusConstellation() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedHub, setSelectedHub] = useState<ChapterHub>(CHAPTER_HUBS[0]);
  const [viewMode, setViewMode] = useState<"india" | "global">("india");
  const [autoSpin, setAutoSpin] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const selectedIdRef = useRef<string>(CHAPTER_HUBS[0].id);
  const autoSpinRef = useRef<boolean>(true);
  const targetRotRef = useRef<{ x: number; y: number }>(
    rotationForLatLng(CHAPTER_HUBS[0].coordinates.lat, CHAPTER_HUBS[0].coordinates.lng)
  );
  const targetCamZRef = useRef<number>(4.35);
  const isDraggingRef = useRef<boolean>(false);

  useEffect(() => {
    selectedIdRef.current = selectedHub.id;
    const base = rotationForLatLng(selectedHub.coordinates.lat, selectedHub.coordinates.lng);
    // Offset slightly upward so hub sits cleanly in upper-middle frame above corner HUD
    targetRotRef.current = { x: base.x - 0.08, y: base.y };
    targetCamZRef.current = selectedHub.scope === "india" && viewMode === "india" ? 4.2 : 5.25;
  }, [selectedHub, viewMode]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  const handleModeSwitch = (mode: "india" | "global") => {
    setViewMode(mode);
    if (mode === "india") {
      setSelectedHub(CHAPTER_HUBS[0]);
      targetCamZRef.current = 4.2;
    } else {
      targetCamZRef.current = 5.3;
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId = 0;

    try {
      const width = container.clientWidth || 540;
      const height = container.clientHeight || 440;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.z = targetCamZRef.current;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const globeGroup = new THREE.Group();
      globeGroup.rotation.x = targetRotRef.current.x;
      globeGroup.rotation.y = targetRotRef.current.y;
      scene.add(globeGroup);

      // 1. Deep Ocean Core Sphere
      const oceanGeo = new THREE.SphereGeometry(GLOBE_RADIUS - 0.015, 64, 64);
      const oceanMat = new THREE.MeshBasicMaterial({
        color: 0x050d1e,
        transparent: true,
        opacity: 0.96,
      });
      globeGroup.add(new THREE.Mesh(oceanGeo, oceanMat));

      // 2. Custom Fresnel Atmospheric Rim Glow Shader
      const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.16, 48, 48);
      const atmoMat = new THREE.ShaderMaterial({
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
            gl_FragColor = vec4(0.22, 0.54, 0.98, 1.0) * intensity * 0.85;
          }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      });
      scene.add(new THREE.Mesh(atmoGeo, atmoMat));

      // 3. Subtle Graticule Lines
      const graticuleMat = new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.12,
      });
      for (let lat = -60; lat <= 60; lat += 30) {
        const pts: THREE.Vector3[] = [];
        for (let lng = -180; lng <= 180; lng += 5) {
          pts.push(new THREE.Vector3(...latLngToVec3(lat, lng, GLOBE_RADIUS)));
        }
        globeGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), graticuleMat));
      }
      for (let lng = -180; lng < 180; lng += 30) {
        const pts: THREE.Vector3[] = [];
        for (let lat = -84; lat <= 84; lat += 5) {
          pts.push(new THREE.Vector3(...latLngToVec3(lat, lng, GLOBE_RADIUS)));
        }
        globeGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), graticuleMat));
      }

      // 4. High-Density Continents Dot Matrix (2.2° spacing)
      const worldPts: number[] = [];
      for (let lat = -58; lat <= 74; lat += 2.2) {
        const stepLng = Math.max(2.2, 2.2 / Math.max(0.25, Math.cos((lat * Math.PI) / 180)));
        for (let lng = -178; lng <= 178; lng += stepLng) {
          if (pointInPolygon(lng, lat, INDIA_POLYGON)) continue;
          if (CONTINENT_POLYGONS.some((poly) => pointInPolygon(lng, lat, poly))) {
            const [x, y, z] = latLngToVec3(lat, lng, GLOBE_RADIUS + 0.006);
            worldPts.push(x, y, z);
          }
        }
      }
      const worldGeo = new THREE.BufferGeometry();
      worldGeo.setAttribute("position", new THREE.Float32BufferAttribute(worldPts, 3));
      globeGroup.add(
        new THREE.Points(
          worldGeo,
          new THREE.PointsMaterial({
            color: 0x60a5fa,
            size: 0.029,
            transparent: true,
            opacity: 0.78,
          })
        )
      );

      // 5. High-Resolution Radiant India Map & Border
      const indiaPts: number[] = [];
      for (let lat = 8; lat <= 35.5; lat += 0.85) {
        for (let lng = 68; lng <= 97; lng += 0.85) {
          if (pointInPolygon(lng, lat, INDIA_POLYGON)) {
            const [x, y, z] = latLngToVec3(lat, lng, GLOBE_RADIUS + 0.012);
            indiaPts.push(x, y, z);
          }
        }
      }
      const indiaGeo = new THREE.BufferGeometry();
      indiaGeo.setAttribute("position", new THREE.Float32BufferAttribute(indiaPts, 3));
      globeGroup.add(
        new THREE.Points(
          indiaGeo,
          new THREE.PointsMaterial({
            color: 0xfbbf24,
            size: 0.036,
            transparent: true,
            opacity: 0.95,
          })
        )
      );

      const indiaBorderVecs = INDIA_POLYGON.map(
        ([lng, lat]) => new THREE.Vector3(...latLngToVec3(lat, lng, GLOBE_RADIUS + 0.016))
      );
      globeGroup.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(indiaBorderVecs),
          new THREE.LineBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.95 })
        )
      );

      // 6. Raised 3D City Pin Beacons + Great-Circle Arcs + Moving Pulses
      const hqHub = CHAPTER_HUBS[0];
      const hqSurface = new THREE.Vector3(
        ...latLngToVec3(hqHub.coordinates.lat, hqHub.coordinates.lng, GLOBE_RADIUS + 0.02)
      );

      const clickableMeshes: THREE.Mesh[] = [];
      const beaconMap: Record<
        string,
        { head: THREE.Mesh; mat: THREE.MeshBasicMaterial; halo: THREE.Mesh }
      > = {};
      const arcPulses: {
        curve: THREE.QuadraticBezierCurve3;
        mesh: THREE.Mesh;
        speed: number;
        offset: number;
      }[] = [];

      CHAPTER_HUBS.forEach((hub, idx) => {
        const isHQ = hub.id === "delhi-ncr";
        const isGlobal = hub.scope === "global";

        const basePos = new THREE.Vector3(
          ...latLngToVec3(hub.coordinates.lat, hub.coordinates.lng, GLOBE_RADIUS + 0.015)
        );
        const pinHeight = isHQ ? 0.17 : 0.11;
        const headPos = new THREE.Vector3(
          ...latLngToVec3(hub.coordinates.lat, hub.coordinates.lng, GLOBE_RADIUS + 0.015 + pinHeight)
        );

        // Pin stem
        const stemGeo = new THREE.BufferGeometry().setFromPoints([basePos, headPos]);
        globeGroup.add(
          new THREE.Line(
            stemGeo,
            new THREE.LineBasicMaterial({
              color: isHQ ? 0xfbbf24 : isGlobal ? 0x34d399 : 0x7dd3fc,
              transparent: true,
              opacity: 0.85,
            })
          )
        );

        // Glowing pin head
        const headGeo = new THREE.SphereGeometry(isHQ ? 0.056 : 0.042, 16, 16);
        const headMat = new THREE.MeshBasicMaterial({
          color: hub.id === selectedIdRef.current ? 0xf59e0b : isGlobal ? 0x10b981 : 0x38bdf8,
        });
        const head = new THREE.Mesh(headGeo, headMat);
        head.position.copy(headPos);
        head.userData = { hubId: hub.id };
        globeGroup.add(head);
        clickableMeshes.push(head);

        // Surface ripple halo
        const haloGeo = new THREE.RingGeometry(0.055, 0.095, 24);
        const haloMat = new THREE.MeshBasicMaterial({
          color: 0xf59e0b,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.45,
        });
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.position.copy(basePos);
        halo.lookAt(basePos.clone().multiplyScalar(2));
        globeGroup.add(halo);

        beaconMap[hub.id] = { head, mat: headMat, halo };

        if (!isHQ) {
          const arcHeight = isGlobal ? GLOBE_RADIUS + 0.72 : GLOBE_RADIUS + 0.25;
          const mid = hqSurface
            .clone()
            .add(basePos)
            .multiplyScalar(0.5)
            .normalize()
            .multiplyScalar(arcHeight);
          const curve = new THREE.QuadraticBezierCurve3(hqSurface, mid, basePos);
          globeGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
              new THREE.LineBasicMaterial({
                color: isGlobal ? 0x34d399 : 0x93c5fd,
                transparent: true,
                opacity: isGlobal ? 0.48 : 0.65,
              })
            )
          );

          const pulse = new THREE.Mesh(
            new THREE.SphereGeometry(0.022, 8, 8),
            new THREE.MeshBasicMaterial({ color: isGlobal ? 0x34d399 : 0xfbbf24 })
          );
          globeGroup.add(pulse);
          arcPulses.push({
            curve,
            mesh: pulse,
            speed: isGlobal ? 0.22 : 0.36,
            offset: idx * 0.16,
          });
        }
      });

      // 7. Pointer Drag + Raycast Click Selection
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let prevX = 0;
      let prevY = 0;
      let downX = 0;
      let downY = 0;

      const onPointerDown = (e: PointerEvent) => {
        isDraggingRef.current = true;
        prevX = e.clientX;
        prevY = e.clientY;
        downX = e.clientX;
        downY = e.clientY;
      };

      const onPointerMove = (e: PointerEvent) => {
        if (!isDraggingRef.current) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        targetRotRef.current.y += dx * 0.008;
        targetRotRef.current.x = Math.max(
          -1.15,
          Math.min(1.15, targetRotRef.current.x + dy * 0.008)
        );
      };

      const onPointerUp = (e: PointerEvent) => {
        if (!isDraggingRef.current) return;
        isDraggingRef.current = false;
        const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (moved < 6) {
          const rect = container.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(clickableMeshes, false);
          if (hits.length > 0) {
            const hubId = hits[0].object.userData?.hubId as string | undefined;
            const found = CHAPTER_HUBS.find((h) => h.id === hubId);
            if (found) setSelectedHub(found);
          }
        }
      };

      container.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 540;
        const h = container.clientHeight || 440;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", handleResize);

      let elapsed = 0;
      const animate = () => {
        elapsed += 0.012;
        if (!prefersReducedMotion) {
          if (autoSpinRef.current && !isDraggingRef.current) {
            targetRotRef.current.y += 0.0012;
          }
          globeGroup.rotation.y += (targetRotRef.current.y - globeGroup.rotation.y) * 0.07;
          globeGroup.rotation.x += (targetRotRef.current.x - globeGroup.rotation.x) * 0.07;
          camera.position.z += (targetCamZRef.current - camera.position.z) * 0.06;

          Object.entries(beaconMap).forEach(([id, entry], idx) => {
            const hub = CHAPTER_HUBS.find((h) => h.id === id);
            const isSelected = id === selectedIdRef.current;
            const isGlobal = hub?.scope === "global";
            entry.mat.color.setHex(isSelected ? 0xf59e0b : isGlobal ? 0x10b981 : 0x38bdf8);
            const scale = isSelected
              ? 1.45 + Math.sin(elapsed * 4.5) * 0.18
              : 0.95 + Math.sin(elapsed * 2.2 + idx) * 0.1;
            entry.head.scale.set(scale, scale, scale);
            const hMat = entry.halo.material as THREE.MeshBasicMaterial;
            hMat.opacity = isSelected ? 0.9 : 0.18;
          });

          arcPulses.forEach((p) => {
            const t = (elapsed * p.speed + p.offset) % 1;
            p.mesh.position.copy(p.curve.getPoint(t));
          });
        }
        renderer?.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        container.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("resize", handleResize);
        renderer?.dispose();
      };
    } catch {
      setWebglFailed(true);
    }
  }, []);

  const visibleHubs =
    viewMode === "india" ? CHAPTER_HUBS.filter((h) => h.scope === "india") : CHAPTER_HUBS;

  return (
    <div className="relative">
      {/* Seamless Radial Spatial Stage (No bulky rectangular container) */}
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-900/10 bg-gradient-to-b from-[#071127] via-[#060C1B] to-[#040710] p-3 text-white shadow-2xl shadow-blue-950/20 dark:border-white/15 sm:p-4">
        {/* Top Floating Controls */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-200">
              Drag Globe · Click 3D Pins
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex rounded-full border border-white/15 bg-white/5 p-0.5 backdrop-blur-md">
              <button
                type="button"
                onClick={() => handleModeSwitch("india")}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                  viewMode === "india"
                    ? "bg-amber-400 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <LocateFixed className="h-3 w-3" />
                India
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch("global")}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                  viewMode === "global"
                    ? "bg-blue-500 text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Globe2 className="h-3 w-3" />
                Global
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAutoSpin((s) => !s)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              aria-label={autoSpin ? "Pause globe rotation" : "Resume globe rotation"}
            >
              {autoSpin ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
          </div>
        </div>

        {/* Tall Unobstructed 3D Canvas */}
        <div className="relative h-[340px] w-full sm:h-[420px]">
          {webglFailed ? (
            <div className="flex h-full w-full items-center justify-center">
              <div className="text-center">
                <Sparkles className="mx-auto h-10 w-10 text-amber-400" />
                <p className="mt-2 font-display text-lg font-bold text-white">
                  InteractUp India &amp; Global Network
                </p>
              </div>
            </div>
          ) : (
            <div
              ref={containerRef}
              className="h-full w-full touch-none cursor-grab active:cursor-grabbing"
            />
          )}
        </div>

        {/* Clean Docked Telemetry Bar Below Canvas (Never covers the globe!) */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
              <span className="font-display text-sm font-bold text-white">{selectedHub.city}</span>
              <span className="rounded-full bg-blue-500/20 px-2 py-0.5 font-mono-code text-[10px] text-blue-300">
                {selectedHub.coordinates.lat.toFixed(1)}°N · {selectedHub.coordinates.lng.toFixed(1)}°E
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono-code text-xs text-emerald-300">
              <Users className="h-3.5 w-3.5" />
              {selectedHub.activeMembers}
            </div>
          </div>
          <p className="mt-1 text-xs font-medium text-amber-200/90">{selectedHub.role}</p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {visibleHubs.map((hub) => {
              const active = selectedHub.id === hub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                    active
                      ? "bg-amber-400 text-slate-950 shadow-sm"
                      : hub.scope === "global"
                      ? "border border-emerald-400/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {hub.city}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
