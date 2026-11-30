import type { SceneConfig, SceneId } from "@/types";
import { Hello } from "@/components/scenes/Hello";
import { Build } from "@/components/scenes/Build";
import { Morph } from "@/components/scenes/Morph";
import { Skills } from "@/components/scenes/Skills";
import { Experience } from "@/components/scenes/Experience";
import { Services } from "@/components/scenes/Services";
import { Process } from "@/components/scenes/Process";
import { Work } from "@/components/scenes/Work";
import { Contact } from "@/components/scenes/Contact";

/**
 * PAGE ORDER: move, add or remove ids here to reorder the site.
 * The text side (left / right) alternates automatically.
 */
export const SCENE_ORDER: SceneId[] = [
  "hello",
  "build",
  "morph",
  "skills",
  "experience",
  "services",
  "process",
  "work",
  "contact",
];

/**
 * PAGE SETTINGS: change `shape` to any of
 * face, sphere, torus, cube, rings, helix, octa, spiral, knot, disc
 */
export const SCENES: Record<SceneId, SceneConfig> = {
  hello: { shape: "sphere", color: "#8fb0ff", Component: Hello },
  build: { shape: "torus", color: "#ff7ccf", Component: Build },
  morph: { shape: "cube", color: "#7cffd4", Component: Morph },
  skills: { shape: "rings", color: "#ffd37c", Component: Skills },
  experience: { shape: "helix", color: "#b57cff", Component: Experience },
  services: { shape: "octa", color: "#ff9f7c", Component: Services },
  process: { shape: "spiral", color: "#7cd9ff", Component: Process },
  work: { shape: "knot", color: "#c4ff7c", Component: Work },
  contact: { shape: "disc", color: "#ff7c8a", Component: Contact },
};
