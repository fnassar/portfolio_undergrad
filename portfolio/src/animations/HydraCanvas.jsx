import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import styles from "./HydraCanvas.module.css";

// A token color as 0–1 RGB, read through a canvas so any CSS color (hex, color-mix) works.
function tokenRgb(name) {
  const context = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  context.fillStyle = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return [r, g, b].map((value) => (value / 255).toFixed(3)).join(", ");
}

// `.palette()`: maps brightness onto the page's own colors, from --bg up to a muted --accent,
// so every patch stays inside the palette.
function paletteFunction() {
  return {
    name: "palette",
    type: "color",
    inputs: [],
    glsl: `float l = dot(_c0.rgb, vec3(0.299, 0.587, 0.114));
      l = pow(clamp(l, 0.0, 1.0), 2.4) * 0.55;
      return vec4(mix(vec3(${tokenRgb("--bg")}), vec3(${tokenRgb("--accent")}), l), 1.0);`,
  };
}

// Hydra (https://hydra.ojack.xyz) drawing `patch`. hydra-synth loads lazily once the browser is idle.
// A new `patch` runs on the same instance, the way Hydra's own editor does; `onError` gets the message when
// it throws (or null when it ran). It pauses with the tab (requestAnimationFrame does); with reduced motion
// it draws one still frame.
// `image`, when set, is loaded into Hydra's s0 before `patch` runs (for patches that use src(s0)).
export default function HydraCanvas({ patch, image, onError }) {
  const canvasRef = useRef(null);
  const hydraRef = useRef(null);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    const start = async () => {
      const { default: Hydra } = await import("hydra-synth");
      if (cancelled) return;
      // Half resolution: the visuals are soft anyway and it keeps the GPU cost low.
      canvas.width = Math.round(window.innerWidth / 2);
      canvas.height = Math.round(window.innerHeight / 2);
      const hydra = new Hydra({
        canvas,
        makeGlobal: false,
        autoLoop: false,
        detectAudio: false,
        enableStreamCapture: false,
      });
      hydra.synth.setFunction(paletteFunction());
      hydraRef.current = hydra;
      setReady(true);
    };
    const idle = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 200));
    const cancelIdle = window.cancelIdleCallback ?? clearTimeout;
    const handle = idle(start, { timeout: 1500 });
    return () => {
      cancelled = true;
      cancelIdle(handle);
      hydraRef.current?.regl.destroy();
      hydraRef.current = null;
    };
  }, []);

  useEffect(() => {
    const hydra = hydraRef.current;
    if (!ready || !hydra) return;
    const scope = hydra.synth;
    if (image) scope.s0.initImage(image);
    try {
      new Function(...Object.keys(scope), patch)(...Object.values(scope));
      onError?.(null);
    } catch (error) {
      onError?.(error.message);
    }
    if (reduce) hydra.tick(16);
  }, [ready, patch, image, reduce, onError]);

  useEffect(() => {
    const hydra = hydraRef.current;
    if (!ready || !hydra) return;
    if (reduce) {
      hydra.tick(4000);
      return;
    }
    let frame;
    let last = performance.now();
    const loop = (now) => {
      hydra.tick(now - last);
      last = now;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [ready, reduce]);

  return (
    <canvas
      ref={canvasRef}
      className={ready ? `${styles.canvas} ${styles.ready}` : styles.canvas}
      aria-hidden="true"
    />
  );
}
