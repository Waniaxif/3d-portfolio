export interface Project {
  title: string;
  stack: string;
  href?: string;
}

// TODO: replace with your real projects
export const projects: Project[] = [
  { title: "Project One", stack: "Next.js · TypeScript" },
  { title: "Project Two", stack: "React · Tailwind" },
  { title: "Project Three", stack: "Three.js · GSAP" },
];
