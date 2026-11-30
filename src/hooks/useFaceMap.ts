"use client";

import { useEffect, useState } from "react";
import {
  buildHead,
  loadFaceMap,
  type HeadData,
} from "@/components/canvas/shapes/face";

const FACE_MAP_URL = "/textures/face-map.jpg";

/** Loads the face map and builds the 3D head. Returns null until it is ready. */
export function useFaceMap(count: number) {
  const [head, setHead] = useState<HeadData | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadFaceMap(FACE_MAP_URL)
      .then((map) => {
        if (!cancelled) setHead(buildHead(map, count));
      })
      .catch((error) => console.error("Face map failed to load:", error));
    return () => {
      cancelled = true;
    };
  }, [count]);

  return head;
}
