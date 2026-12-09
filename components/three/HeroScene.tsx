"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap-config";
import { mountStage, type Stage } from "@/lib/three-setup";
import { isMobile } from "@/lib/performance";

/* Patung batu prosedural (bukan model asli) dengan cahaya cinematic, wireframe biru, dan parallax mouse. */
export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let stage: Stage;
    try {
      stage = mountStage(container, 6, 40);
    } catch {
      return;
    }
    const { THREE, scene, camera, renderer } = stage;
    const mobile = isMobile();

    const group = new THREE.Group();
    scene.add(group);

    // Bentuk batu: icosphere yang di-displace dengan noise sederhana
    const geo = new THREE.IcosahedronGeometry(1.4, mobile ? 3 : 5);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      n.copy(v).normalize();
      const d = 0.14 * Math.sin(3 * n.x + 1.3) * Math.cos(2.2 * n.y) + 0.08 * Math.sin(5 * n.z) + 0.04 * Math.sin(9 * n.y);
      v.copy(n).multiplyScalar(1.4 + d);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xb9c3cd, roughness: 0.8, metalness: 0.05 })));

    // Cahaya
    scene.add(new THREE.AmbientLight(0x3a4450, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(-4, 3, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x168bff, 4, 20);
    rim.position.set(3, -1, -2);
    scene.add(rim);

    // Wireframe pelindung dan objek melayang
    const shell = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.3, 1)),
      new THREE.LineBasicMaterial({ color: 0x168bff, transparent: true, opacity: 0.22 })
    );
    group.add(shell);

    const gem = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.OctahedronGeometry(0.5, 0)),
      new THREE.LineBasicMaterial({ color: 0x7dcbff, transparent: true, opacity: 0.7 })
    );
    scene.add(gem);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.006, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0x168bff, transparent: true, opacity: 0.55 })
    );
    ring.rotation.x = Math.PI / 2.4;
    scene.add(ring);

    // Interaksi: mouse dan sentuhan
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.05;
      cur.y += (target.y - cur.y) * 0.05;
      const s = performance.now() * 0.001;
      group.rotation.y = s * 0.15 + cur.x * 0.4;
      group.rotation.x = cur.y * 0.2;
      shell.rotation.y = -s * 0.1;
      gem.rotation.x = s * 0.5;
      gem.rotation.y = s * 0.4;
      gem.position.set(2.1, 1.3 + Math.sin(s) * 0.2, 0.4);
      ring.rotation.z = s * 0.08;
      camera.position.x = cur.x * 0.6;
      camera.position.y = -cur.y * 0.4;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      geo.dispose();
      stage.dispose();
    };
  }, []);

  return <div ref={ref} className="absolute inset-0" aria-hidden="true" />;
}
