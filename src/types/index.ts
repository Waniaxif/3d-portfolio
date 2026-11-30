import type { ComponentType } from "react";

export type ShapeName =
  | "face"
  | "sphere"
  | "torus"
  | "cube"
  | "rings"
  | "helix"
  | "octa"
  | "spiral"
  | "knot"
  | "disc";

export type SceneId =
  | "hello"
  | "build"
  | "morph"
  | "skills"
  | "experience"
  | "services"
  | "process"
  | "work"
  | "contact";

export type Side = "left" | "right";

export interface SceneConfig {
  /** which 3D particle shape this page shows */
  shape: ShapeName;
  /** particle color for this page */
  color: string;
  /** the page content */
  Component: ComponentType;
}
