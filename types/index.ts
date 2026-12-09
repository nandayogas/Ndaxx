export type Category = "ALL" | "VFX" | "COLOR" | "COMMERCIAL" | "SHORT FILM";
export type ProjectCategory = Exclude<Category, "ALL">;

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  video?: string;
  poster?: string;
}

export interface ArchiveItem {
  id: number;
  type: "photo" | "exp" | "video";
  caption: string;
  height: number;
}

export interface Skill {
  name: string;
  level: number;
}
