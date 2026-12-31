"use client";

import { useEffect, useRef } from "react";
import { COUNT, drawHand, HAND_VIEWBOX, POSES, type HandLayer, type Pose } from "@/lib/hand";
import { Hand } from "./Hand";

const { width: W, height: H } = HAND_VIEWBOX;

const clamp = (t: number) => Math.min(1, Math.max(0, t));
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Largest position and scale that keeps the hand inside a slot. */
function fit(slot: Element) {
  const box = slot.getBoundingClientRect();
  const scale = Math.min(box.width / W, box.height / H);
  return [box.left + (box.width - W * scale) / 2, box.top + (box.height - H * scale) / 2, scale];
}

/**
 * One hand that travels between three slots on the page (opening, tour, contact)
 * and counts out the current job or project. It reads the server-rendered page
 * through data attributes and never changes how scrolling works.
 */
export function GuideHand() {
  const holder = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = holder.current;
    const slots = ["opening", "tour", "contact"].map((name) => document.querySelector(`[data-slot="${name}"]`));
    const tour = document.querySelector("[data-tour]");
    const [opening, side, contact] = slots;
    if (!el || !svg.current || !tour || !opening || !side || !contact) return;

    const steps = [...document.querySelectorAll<HTMLElement>("[data-count]")];
    const titles = [...document.querySelectorAll<HTMLElement>("[data-title]")];
    const layers = [...svg.current.querySelectorAll<SVGPathElement>("[data-layer]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = new AbortController();
    const on = { passive: true, signal: listeners.signal };

    // Pose: ease the joints towards the goal, then stop.
    let current: number[] = [...POSES.rest];
    let goal: Pose = POSES.open;
    let look = [-0.12, 0];
    let lookGoal = [-0.12, 0];
    let poseFrame = 0;
    let last = 0;

    const animate = (now: number) => {
      const elapsed = last ? Math.min(now - last, 64) : 16;
      last = now;
      const k = reduced.matches ? 1 : 1 - Math.exp(-elapsed / 120);
      current = current.map((value, i) => value + (goal[i] - value) * k);
      look = look.map((value, i) => value + (lookGoal[i] - value) * k);
      const left = [...current.map((v, i) => goal[i] - v), ...look.map((v, i) => lookGoal[i] - v)];
      const drawing = drawHand(current, look[0], look[1]);
      layers.forEach((path) => path.setAttribute("d", drawing[path.dataset.layer as HandLayer]));
      if (left.some((v) => Math.abs(v) > 0.001)) {
        poseFrame = requestAnimationFrame(animate);
      } else {
        poseFrame = 0;
        last = 0;
      }
    };
    const wake = () => {
      if (!poseFrame) poseFrame = requestAnimationFrame(animate);
    };

    // Place: follow the slots as the page scrolls.
    let active = -1;
    const place = () => {
      const view = window.innerHeight;
      // Wait before crossing over, so the hand clears the opening text first.
      const entered = clamp(1 - tour.getBoundingClientRect().top / view);
      const t = reduced.matches ? Math.round(entered) : ease(clamp((entered - 0.42) / 0.58));
      const start = fit(opening);
      const end = fit(side);
      // Once the side has scrolled away, the hand waits in the contact section.
      const atContact = side.getBoundingClientRect().bottom < 0;
      const [x, y, scale] = atContact ? fit(contact) : start.map((value, i) => value + (end[i] - value) * t);
      el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;

      // On small screens the side is a bar at the top, so a step is current once it nears that bar.
      const barHeight = side.parentElement!.offsetHeight;
      const line = barHeight < view * 0.5 ? barHeight + view * 0.15 : view * 0.5;
      let index = -1;
      steps.forEach((step, i) => {
        if (step.getBoundingClientRect().top < line) index = i;
      });
      const showing = Math.max(index, 0);
      if (showing !== active) {
        active = showing;
        titles.forEach((title, i) => {
          title.dataset.title = i === showing ? "on" : i < showing ? "past" : "next";
        });
      }
      // Chapter headings count as 0, so the hand opens and the count visibly restarts.
      const count = index < 0 || atContact ? 0 : Number(steps[index].dataset.count);
      const next = count ? COUNT[count - 1] : POSES.open;
      if (next !== goal) {
        goal = next;
        wake();
      }
    };
    let placeFrame = 0;
    const schedule = () => {
      if (placeFrame) return;
      placeFrame = requestAnimationFrame(() => {
        placeFrame = 0;
        place();
      });
    };

    addEventListener("scroll", schedule, on);
    addEventListener("resize", schedule, on);
    const resized = new ResizeObserver(schedule);
    resized.observe(document.body);
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      addEventListener(
        "pointermove",
        (event) => {
          if (reduced.matches) return;
          lookGoal = [(event.clientX / innerWidth - 0.5) * 0.7, (0.5 - event.clientY / innerHeight) * 0.3];
          wake();
        },
        on,
      );
    }

    place();
    wake();
    document.documentElement.dataset.guide = "on";

    return () => {
      listeners.abort();
      resized.disconnect();
      cancelAnimationFrame(poseFrame);
      cancelAnimationFrame(placeFrame);
      delete document.documentElement.dataset.guide;
    };
  }, []);

  return (
    <div ref={holder} className="guide" style={{ width: W, height: H }}>
      <Hand ref={svg} pose={POSES.rest} />
    </div>
  );
}
