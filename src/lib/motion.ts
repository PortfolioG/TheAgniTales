"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";

let registered = false;
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, Draggable, useGSAP);
  registered = true;
}
registerGsap();

export { gsap, ScrollTrigger, Draggable, useGSAP };

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduced";
}

/** Reactive reduced-motion flag: OS setting OR the on-site "Reduce motion" toggle. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches || document.documentElement.dataset.motion === "reduced");
    update();
    mq.addEventListener("change", update);
    window.addEventListener("agni:motion", update);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("agni:motion", update);
    };
  }, []);
  return reduced;
}

export function setMotionPreference(reduced: boolean) {
  document.documentElement.dataset.motion = reduced ? "reduced" : "full";
  try {
    localStorage.setItem("agni-tales:motion", reduced ? "reduced" : "full");
  } catch {}
  window.dispatchEvent(new Event("agni:motion"));
}
