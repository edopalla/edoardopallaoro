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

export type YearGroup = {
  label: string;
  projects: Project[];
};

export const site: Settings = content.settings;

export const projects: Project[] = content.projects;

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function groupByYear(list: Project[]): YearGroup[] {
  const years = [...new Set(list.map((project) => project.year))].sort((a, b) => (b ?? 0) - (a ?? 0));
  return years.map((year) => ({
    label: year ? String(year) : "Selected",
    projects: list.filter((project) => project.year === year),
  }));
}

export function padCount(value: number) {
  return String(value).padStart(2, "0");
}

const numerals: [number, string][] = [
  [100, "c"],
  [90, "xc"],
  [50, "l"],
  [40, "xl"],
  [10, "x"],
  [9, "ix"],
  [5, "v"],
  [4, "iv"],
  [1, "i"],
];

export function toRoman(value: number) {
  let remaining = value;
  let result = "";
  for (const [amount, numeral] of numerals) {
    while (remaining >= amount) {
      result += numeral;
      remaining -= amount;
    }
  }
  return result;
}
