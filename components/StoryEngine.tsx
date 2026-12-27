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
  assets,
  cards,
  fiberStrip,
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

const scripts: Record<string, Promise<unknown>> = {};
const addScript = (name: string) =>
  (scripts[name] ??= new Promise((ok, fail) => {
    const script = document.createElement("script");
    script.src = `/story/${name}.js`;
    script.onload = ok;
    script.onerror = fail;
    document.head.append(script);
  }));

// one engine for the whole visit
let engine: Promise<Engine> | undefined;
async function loadEngine() {
  const query = new URLSearchParams(location.search);
  if (!query.has("nogl") && !query.has("points"))
    try {
      await Promise.all(
        ["three", "globe-data", "tree", "cabin-data", "story3d"].map(addScript),
      );
      return storyEngine3D();
    } catch (error) {
      console.warn("3D story not available, using the point version.", error);
    }
  await addScript("geo");
  await addScript("story");
  return storyEngine();
}

// called by the story scripts when the position changes
function showStep(story: HTMLElement, position: number) {
  const turn = turns.findIndex((v) => position < v);
  const step = turn < 0 ? turns.length : turn;
  const between = (range: { from: number; to: number }) =>
    position > range.from && position < range.to;

  story
    .querySelectorAll(".hud")
    .forEach((el, k) => el.classList.toggle("on", between(cards[k])));
  story.querySelector(".ftth")!.classList.toggle("on", between(fiberStrip));
  // the five chips of the BIM step (6th) follow assets 4 to 8
  story
    .querySelectorAll(".say div:nth-child(6) .st-del span")
    .forEach((el, k) => el.classList.toggle("cur", between(assets[k + 4])));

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
    // short wait, so the words paint before the 3D files load
    const timer = setTimeout(async () => {
      const loaded = await (engine ??= loadEngine());
      if (left) return;
      // back on this page: redraw only, mounting twice would double the labels
      if (running.current) return loaded.redo();
      loaded.mount(el);
      running.current = loaded;
    }, 30);
    return () => {
      left = true;
      clearTimeout(timer);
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
