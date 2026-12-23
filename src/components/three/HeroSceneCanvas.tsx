"use client";

import dynamic from "next/dynamic";
import { Component, Suspense, useEffect, useState, type ReactNode } from "react";

const HeroScene = dynamic(() => import("./HeroScene").then((mod) => mod.HeroScene), {
  ssr: false,
  loading: () => null,
});

/** Shown when the browser has no WebGL, so the hero still has its core. */
function StaticCore() {
  return (
    <svg viewBox="-100 -100 200 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="core-glow">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.12" stopColor="#00f0ff" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#7c3aed" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="62" fill="url(#core-glow)" />
      <g fill="none" strokeWidth="0.7">
        <ellipse rx="88" ry="30" stroke="#00f0ff" opacity="0.6" transform="rotate(-18)" />
        <ellipse rx="90" ry="46" stroke="#a855f7" opacity="0.5" transform="rotate(38)" />
        <circle r="74" stroke="#7c3aed" opacity="0.5" strokeDasharray="1 5" strokeLinecap="round" strokeWidth="1.6" />
        <circle r="54" stroke="#00f0ff" opacity="0.5" strokeDasharray="0.5 4" strokeLinecap="round" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

/** Keeps a 3D failure inside the hero instead of taking the whole page down. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <StaticCore /> : this.props.children;
  }
}

export function HeroSceneCanvas() {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => setWebgl(hasWebGL()), []);

  return (
    <div className="absolute inset-0 h-full w-full">
      {webgl === false && <StaticCore />}
      {webgl && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
