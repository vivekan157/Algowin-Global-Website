"use client";

import {
  useEffect,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  agents,
  cards,
  fiberStrip,
  steps,
  stops,
  topics,
  turns,
} from "@/content/story";

// Loads the 3D scripts in public/story and syncs the words and panels with the scroll.
// Without WebGL 2, or with ?nogl, the simpler story.js is used.
// The scripts are patched: they check offsetParent, not isConnected, because Next keeps the hidden home page in the document.
// story3d.js also has our own survey car, not the design's.

type Engine = {
  mount(el: HTMLElement): void;
  to(position: number): number;
  redo(): void;
};
declare const storyEngine3D: () => Engine; // public/story/story3d.js
declare const storyEngine: () => Engine; // public/story/story.js
declare global {
  // read by the story scripts
  interface Window {
    showStep: (position: number) => void;
    AGENTS: string[];
  }
}

const addScript = (name: string) =>
  new Promise((ok, fail) => {
    const script = document.createElement("script");
    script.src = `/story/${name}.js`;
    script.onload = ok;
    script.onerror = fail;
    document.head.append(script);
  });

const files3d = ["three", "globe-data", "tree", "cabin-data", "story3d"];
let arrived = 0; // how many of them have loaded: the waiting globe fills in with it

// one engine for the whole visit
let engine: Promise<Engine> | undefined;
async function loadEngine() {
  const query = new URLSearchParams(location.search);
  if (!query.has("nogl") && !query.has("points"))
    try {
      await Promise.all(
        files3d.map((name) => addScript(name).then(() => arrived++)),
      );
      return storyEngine3D();
    } catch (error) {
      console.warn("3D story not available, using the point version.", error);
    }
  await Promise.all(["geo", "story"].map(addScript));
  return storyEngine();
}

// A globe of points, drawn until the 3D scene is ready. More points appear as each 3D file arrives.
// It sits where the scene's own globe appears (setViewOffset in story3d.js). Returns how to stop it.
function waitGlobe(canvas: HTMLCanvasElement) {
  const draw = canvas.getContext("2d")!;
  const colours = getComputedStyle(canvas);
  const [far, near, mark] = ["--lo", "--hi", "--accent"].map((name) =>
    colours.getPropertyValue(name),
  );
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = () =>
    Math.min(canvas.clientWidth * 0.5, canvas.clientHeight * 0.39);
  const count = Math.round(Math.min(9000, size() ** 2 * 0.09)); // as dense on any screen
  // spread evenly over a sphere; order: when the point appears, 0 first
  const points = Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * i + 1) / count;
    const r = Math.sqrt(1 - y * y);
    const turn = i * 2.4;
    return {
      x: Math.cos(turn) * r,
      y,
      z: Math.sin(turn) * r,
      order: Math.random(),
      mark: i % 170 === 40,
    };
  });
  let shown = 0;
  let frame = 0;

  function paint(time: number) {
    const scale = Math.min(devicePixelRatio, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * scale)) {
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
    }
    const wide = w > 799;
    const radius = size();
    const midX = wide ? w * 0.65 : w * 0.5;
    const midY = wide ? h * 0.52 : h * 0.37;
    const goal = (arrived + 1) / (files3d.length + 1);
    shown += (goal - shown) * (still ? 1 : 0.06);
    const angle = still ? 0.6 : time * 0.00013;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    draw.setTransform(scale, 0, 0, scale, 0, 0);
    draw.clearRect(0, 0, w, h);
    for (const point of points) {
      if (point.order > shown) continue;
      const x = point.x * cos + point.z * sin;
      const z = point.z * cos - point.x * sin;
      // tilted towards the viewer; depth: 0 at the back, 1 at the front
      const y = point.y * 0.93 - z * 0.37;
      const depth = (point.y * 0.37 + z * 0.93 + 1) / 2;
      const dot = (0.8 + depth) * (point.mark ? 1.6 : 1);
      draw.globalAlpha = 0.12 + 0.78 * depth;
      draw.fillStyle = point.mark ? mark : depth > 0.5 ? near : far;
      draw.fillRect(
        midX + radius * x - dot / 2,
        midY - radius * y - dot / 2,
        dot,
        dot,
      );
    }
    frame = requestAnimationFrame(paint);
  }
  frame = requestAnimationFrame(paint);
  return () => cancelAnimationFrame(frame);
}

const chips = steps.flatMap((step) => step.chips); // same order as in Story.tsx

// called by the story scripts when the position changes
function showStep(story: HTMLElement, position: number) {
  const turn = turns.findIndex((v) => position < v);
  const step = turn < 0 ? turns.length : turn;
  const between = ({
    from = Infinity,
    to = 0,
  }: {
    from?: number;
    to?: number;
  }) => position >= from && position < to;

  story
    .querySelectorAll(".hud")
    .forEach((el, k) => el.classList.toggle("on", between(cards[k])));
  story.querySelector(".ftth")!.classList.toggle("on", between(fiberStrip));
  story
    .querySelectorAll(".st-del > *")
    .forEach((el, k) => el.classList.toggle("cur", between(chips[k])));

  if (story.dataset.step === String(step)) return;
  story.dataset.step = String(step);
  [...story.querySelector(".say")!.children].forEach((el, k) =>
    el.classList.toggle("on", k === step),
  );
  story.querySelectorAll(".wg").forEach((el, k) => {
    const on = topics[k].steps.includes(step);
    el.classList.toggle("on", on);
    el.firstElementChild!.classList.toggle("on", on);
  });
  story
    .querySelectorAll("[data-go]")
    .forEach((el) =>
      el.classList.contains("on")
        ? el.setAttribute("aria-current", "step")
        : el.removeAttribute("aria-current"),
    );
}

export default function StoryEngine({ children }: { children: ReactNode }) {
  const story = useRef<HTMLDivElement>(null);
  const running = useRef<Engine>(null);

  useEffect(() => {
    const el = story.current!;
    let left = false;
    window.AGENTS = agents;
    window.showStep = (position) => showStep(el, position);
    const wait = el.querySelector<HTMLCanvasElement>(".wait")!;
    const stopWait = "ready" in el.dataset ? undefined : waitGlobe(wait);
    // short wait, so the words paint before the 3D files load
    const timer = setTimeout(async () => {
      const loaded = await (engine ??= loadEngine());
      if (left) return;
      // back on this page: redraw only, mounting twice would double the labels
      if (running.current) return loaded.redo();
      loaded.mount(el);
      running.current = loaded;
      el.dataset.ready = ""; // Story.css fades the waiting globe out
      // after the fade: stop drawing it and free its picture
      setTimeout(() => {
        stopWait?.();
        wait.width = 0;
      }, 1200);
    }, 30);
    return () => {
      left = true;
      clearTimeout(timer);
      stopWait?.();
    };
  }, []);

  // data-go: the step to scroll to
  function go(event: MouseEvent<HTMLDivElement>) {
    const button = (event.target as Element).closest<HTMLElement>("[data-go]");
    if (!button || !running.current) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({
      top: running.current.to(stops[Number(button.dataset.go)]),
      behavior: still ? "auto" : "smooth",
    });
  }

  // pole card: a row and its label on the picture light up together
  function point(event: PointerEvent<HTMLDivElement>) {
    const key = (event.target as Element).closest<HTMLElement>("[data-k]")
      ?.dataset.k;
    event.currentTarget
      .querySelectorAll<HTMLElement>("[data-k]")
      .forEach((el) => {
        el.classList.toggle("hi", el.dataset.k === key);
        el.classList.toggle(
          "lo",
          !!key && el.dataset.k !== key && el.classList.contains("tag"),
        );
      });
  }

  return (
    <div className="story" ref={story} onClick={go} onPointerOver={point}>
      {children}
    </div>
  );
}
