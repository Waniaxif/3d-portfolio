export interface SkillGroup {
  label: string;
  items: string[];
}

// TODO: replace with your real skills
export const skillGroups: SkillGroup[] = [
  { label: "Core", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  {
    label: "Motion & 3D",
    items: ["Three.js", "GSAP", "GLSL", "Framer Motion"],
  },
  { label: "Tools", items: ["Git", "Figma", "Vercel", "Jest"] },
];
