export type Category = "ALL" | "VFX" | "COLOR" | "COMMERCIAL" | "SHORT FILM";
export type ProjectCategory = Exclude<Category, "ALL">;

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  description: string;
  role: string;
  software: string;
  video?: string;
}
