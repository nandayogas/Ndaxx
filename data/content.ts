import type { Category, Project } from "@/types";

export const CATEGORIES: Category[] = ["ALL", "VFX", "COLOR", "COMMERCIAL", "SHORT FILM"];

/* Judul, tahun, dan kategori dari brief. Deskripsi, role, dan software masih placeholder. */
export const PROJECTS: Project[] = [
  {
    id: "vfx-2026",
    title: "VFX PROJECT",
    category: "VFX",
    year: "2026",
    description: "[DESKRIPSI PROJECT — ganti dengan ringkasan pekerjaan VFX ini]",
    role: "[ROLE]",
    software: "[SOFTWARE]",
  },
  {
    id: "color-2026",
    title: "COLOR GRADING",
    category: "COLOR",
    year: "2026",
    description: "[DESKRIPSI PROJECT — ganti dengan ringkasan color grading ini]",
    role: "[ROLE]",
    software: "[SOFTWARE]",
  },
  {
    id: "commercial-2025",
    title: "COMMERCIAL",
    category: "COMMERCIAL",
    year: "2025",
    description: "[DESKRIPSI PROJECT — ganti dengan ringkasan commercial ini]",
    role: "[ROLE]",
    software: "[SOFTWARE]",
  },
];
