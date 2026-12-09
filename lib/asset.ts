/* Menambahkan basePath ke path file di public/ (contoh: /brand/navigation_logo.png). */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE}${path}`;
}
