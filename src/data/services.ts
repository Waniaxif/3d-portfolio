export interface Service {
  title: string;
  summary: string;
}

// TODO: replace with the services you really offer
export const services: Service[] = [
  { title: "Web Development", summary: "Fast, scalable sites and web apps." },
  { title: "3D & Interactive", summary: "Immersive WebGL experiences." },
  { title: "UI Implementation", summary: "Pixel-perfect builds from design." },
  {
    title: "Performance & A11y",
    summary: "Audits, speed and accessibility fixes.",
  },
];
