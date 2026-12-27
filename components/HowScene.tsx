"use client";

import { useEffect, useRef } from "react";

// Drawn in the browser: the stages are placed by measuring the curve.
const CURVE = "M490 410 C620 410 640 300 720 270 S860 150 950 110";
const STAGES = [
  "Site acquisition",
  "RF planning",
  "Site survey",
  "Network design",
  "Drawings",
  "Optimization",
];

function draw(svg: SVGSVGElement) {
  // backdrop: glow and dots
  let h = `<defs><radialGradient id="how-hz"><stop class="hz" offset="0" stop-opacity=".26"/><stop class="hz" offset="1" stop-opacity="0"/></radialGradient></defs><ellipse cx="740" cy="260" rx="340" ry="240" fill="url(#how-hz)"/>`;
  for (let i = 0; i < 200; i++) {
    const a = Math.random() * 6.28;
    const r = 40 + Math.random() * 340;
    h += `<circle class="dot" cx="${(740 + Math.cos(a) * r * 1.2).toFixed(1)}" cy="${(260 + Math.sin(a) * r * 0.75).toFixed(1)}" r="${(0.6 + Math.random()).toFixed(1)}" opacity="${(0.07 + Math.random() * 0.2).toFixed(2)}"/>`;
  }
  h += `<defs><linearGradient id="how-g" x1="0" y1="0" x2="0" y2="1"><stop class="hz" offset="0" stop-opacity=".24"/><stop class="hz" offset="1" stop-opacity="0"/></linearGradient></defs>
    <path d="${CURVE} V440 H490 Z" fill="url(#how-g)"/><path class="lm" d="M480 440 H960" opacity=".5"/><path id="how-p" class="draw" pathLength="1" d="${CURVE}" style="animation-duration:3.2s"/>`;
  svg.innerHTML = h;

  // place the stages on the curve
  const path = svg.querySelector<SVGPathElement>("#how-p")!;
  const length = path.getTotalLength();
  STAGES.forEach((name, i) => {
    const q = path.getPointAtLength(length * (0.02 + i * 0.192));
    const x = +q.x.toFixed(1);
    const y = +q.y.toFixed(1);
    const last = i === 5;
    h +=
      `<path class="lm" d="M${x} ${y + 16} V440" opacity=".4" style="stroke-dasharray:2 5"/>` +
      (last ? `<circle class="ring" cx="${x}" cy="${y}" r="70"/>` : "") +
      `<g class="pop" style="animation-delay:${(0.3 + i * 0.55).toFixed(2)}s"><circle class="hole" cx="${x}" cy="${y}" r="16"/><text class="t a" x="${x}" y="${y + 4}" text-anchor="middle">0${i + 1}</text><text class="t" x="${last ? x - 24 : x + 24}" y="${last ? y - 20 : y + 26}" text-anchor="${last ? "end" : "start"}" style="font-size:11px">${name}</text></g>`;
  });
  // two sparks along the curve
  [3.4, 5.9].forEach((begin) => {
    h += `<circle class="spark" r="4" opacity="0"><set attributeName="opacity" to="1" begin="${begin}s"/><animateMotion dur="5s" begin="${begin}s" repeatCount="indefinite"><mpath href="#how-p"/></animateMotion></circle>`;
  });
  svg.innerHTML = h;
  svg.setCurrentTime(0);
}

export default function HowScene() {
  const scene = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = scene.current;
    if (!svg) return;
    draw(svg);
    // wide, low screen: show the whole drawing. Otherwise fill the height.
    const fit = () => {
      const box = svg.getBoundingClientRect();
      svg.setAttribute(
        "preserveAspectRatio",
        box.width / box.height > 1000 / 560
          ? "xMaxYMid meet"
          : "xMaxYMin slice",
      );
    };
    const follow = (e: PointerEvent) => {
      if (e.clientY > innerHeight) return;
      svg.style.transform = `translate(${-(e.clientX / innerWidth - 0.5) * 18}px,${-(e.clientY / innerHeight - 0.5) * 10}px)`;
    };
    fit();
    addEventListener("resize", fit);
    addEventListener("pointermove", follow);
    return () => {
      removeEventListener("resize", fit);
      removeEventListener("pointermove", follow);
    };
  }, []);

  return (
    <svg
      ref={scene}
      className="scene"
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMaxYMin slice"
      aria-hidden="true"
    />
  );
}
