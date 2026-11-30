"use client";

import { useState } from "react";

const DESKTOP_COUNT = 22000;
const MOBILE_COUNT = 12000;

/** Fewer particles on phones and weaker devices. Only runs in the browser. */
export function useParticleCount() {
  const [count] = useState(() => {
    const small = window.matchMedia("(max-width: 700px)").matches;
    const weak = (navigator.hardwareConcurrency ?? 8) <= 4;
    return small || weak ? MOBILE_COUNT : DESKTOP_COUNT;
  });
  return count;
}
