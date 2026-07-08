export type SkillGroup = "ml" | "llm" | "backend" | "language";

export interface Skill {
  name: string;
  group: SkillGroup;
  description: string;
}

export interface Project {
  index: string;
  name: string;
  descriptor: string;
  overview: string;
  metric: string;
  tags: string[];
  github: string;
}
