"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "@/animations/gsap-config";
import { isMobile } from "@/lib/performance";

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mobile = isMobile();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: "high-performance" });
    } catch {
      canvas.style.background = "radial-gradient(circle at 50% 40%, rgba(255,22,140,.12), transparent 60%)";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.055);
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 8;

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    resize();

    // Partikel
    const N = mobile ? 350 : 1200;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 32;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xff168c, size: 0.04, transparent: true, opacity: 0.7, depthWrite: false });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // Wireframe mengambang
    const geos = [
      new THREE.IcosahedronGeometry(1, 0),
      new THREE.OctahedronGeometry(1, 0),
      new THREE.TorusKnotGeometry(0.6, 0.18, 64, 8),
    ];
    const objs: { mesh: THREE.LineSegments; base: THREE.Vector3; spd: number; hover: number }[] = [];
    const count = mobile ? 4 : 8;
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.LineSegments(
        new THREE.WireframeGeometry(geos[i % geos.length]),
        new THREE.LineBasicMaterial({ color: 0xff168c, transparent: true, opacity: 0.5 })
      );
      const base = new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6 - 2);
      mesh.position.copy(base);
      scene.add(mesh);
      objs.push({ mesh, base, spd: Math.random() * 0.4 + 0.15, hover: 0 });
    }

    // Interaksi
    const target = { x: 0, y: 0, px: window.innerWidth / 2, py: window.innerHeight / 2 };
    const smooth = { x: 0, y: 0 };
    let progress = 0;
    const projected = new THREE.Vector3();

    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      target.px = e.clientX;
      target.py = e.clientY;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    };
    onScroll();

    const tick = () => {
      smooth.x += (target.x - smooth.x) * 0.05;
      smooth.y += (target.y - smooth.y) * 0.05;
      camera.position.set(smooth.x * 0.8, -smooth.y * 0.5, 8 - progress * 3);
      camera.lookAt(0, 0, 0);

      const t = performance.now() * 0.001;
      points.rotation.y = t * 0.02 + progress * 0.6;
      points.position.y = -progress * 2;

      objs.forEach((o, i) => {
        const { mesh, base, spd } = o;
        mesh.rotation.x = t * spd + progress * (i + 1) * 0.3;
        mesh.rotation.y = t * spd * 0.7;
        mesh.position.set(
          base.x + smooth.x * (i % 2 ? 0.3 : -0.3),
          base.y + Math.sin(t * 0.6 + i) * 0.25 - progress * (i % 2 ? 2 : 3),
          base.z
        );
        // Hover: wireframe berubah warna saat pointer dekat
        projected.copy(mesh.position).project(camera);
        const sx = (projected.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-projected.y * 0.5 + 0.5) * window.innerHeight;
        const near = Math.hypot(sx - target.px, sy - target.py) < 160 ? 1 : 0;
        o.hover += (near - o.hover) * 0.08;
        (mesh.material as THREE.LineBasicMaterial).color.setRGB(1, (22 + 55 * o.hover) / 255, (140 + 44 * o.hover) / 255);
      });

      renderer.render(scene, camera);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      objs.forEach((o) => {
        o.mesh.geometry.dispose();
        (o.mesh.material as THREE.Material).dispose();
      });
      geos.forEach((g) => g.dispose());
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
