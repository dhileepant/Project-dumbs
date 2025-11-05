export type Project = {
  id: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  shortDescription: string;
  tags: string[];
  techStack: string[];
  demoUrl?: string;
  sourceUrl?: string;
  imageUrl?: string;
};
