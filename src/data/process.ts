export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
}

// TODO: replace with how you really work
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    summary: "Goals, audience and requirements.",
  },
  {
    step: "02",
    title: "Design",
    summary: "Structure, style and interaction plan.",
  },
  { step: "03", title: "Build", summary: "Clean, tested, performant code." },
  { step: "04", title: "Launch", summary: "Deploy, monitor and improve." },
];
