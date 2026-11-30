import content from "./content.json";

export type Photo = {
  src: string;
  width: number;
  height: number;
  position?: string;
};

export type Project = {
  slug: string;
  title: string;
  updatedAt: string;
  onOverview: boolean;
  story?: string;
  year?: number;
  category: string;
  cover: Photo;
  photos: Photo[];
};

export type Settings = {
  name: string;
  discipline: string;
  location?: string;
  bio?: string;
  email: string;
  instagram: string;
  description: string;
};

export const site: Settings = content.settings;

export const projects: Project[] = content.projects;

export const overviewProjects = projects.filter((project) => project.onOverview);

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function padCount(value: number) {
  return String(value).padStart(2, "0");
}

export type YearGroup = {
  label: string;
  projects: Project[];
};

export function groupByYear(list: Project[]): YearGroup[] {
  const years = [...new Set(list.map((project) => project.year))].sort((a, b) => (b ?? 0) - (a ?? 0));
  return years.map((year) => ({
    label: year ? String(year) : "Selected",
    projects: list.filter((project) => project.year === year),
  }));
}
