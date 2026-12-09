"use client";

import dynamic from "next/dynamic";

/* Scene 3D dimuat hanya di klien, tidak ikut di bundle server. */
const ThreeBackground = dynamic(() => import("@/components/three/ThreeBackground"), {
  ssr: false,
  loading: () => null,
});

export default function BackgroundLoader() {
  return <ThreeBackground />;
}
