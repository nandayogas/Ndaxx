"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap-config";
import { mountStage, type Stage } from "@/lib/three-setup";

/* Globe wireframe dengan garis orbit yang berputar. */
export default function AboutGlobe() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let stage: Stage;
    try {
      stage = mountStage(container, 4.2, 40);
    } catch {
      return;
    }
    const { THREE, scene, camera, renderer } = stage;

    const group = new THREE.Group();
    scene.add(group);

    const globe = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.SphereGeometry(1.4, 24, 16)),
      new THREE.LineBasicMaterial({ color: 0x168bff, transparent: true, opacity: 0.5 })
    );
    group.add(globe);

    const orbitA = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.008, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0x7dcbff, transparent: true, opacity: 0.8 })
    );
    orbitA.rotation.x = Math.PI / 2.2;
    group.add(orbitA);

    const orbitB = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.008, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0x168bff, transparent: true, opacity: 0.6 })
    );
    orbitB.rotation.y = Math.PI / 3;
    group.add(orbitB);

    const target = { x: 0 };
    const cur = { x: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.05;
      const s = performance.now() * 0.001;
      group.rotation.y = s * 0.2 + cur.x * 0.5;
      orbitA.rotation.z = s * 0.3;
      orbitB.rotation.z = -s * 0.2;
      renderer.render(scene, camera);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      stage.dispose();
    };
  }, []);

  return <div ref={ref} className="absolute inset-0" aria-hidden="true" />;
}
