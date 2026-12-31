import Image from "next/image";
import nomadai from "@/assets/nomadai.jpg";
import type { ProjectVisual } from "@/content";
import { POSES } from "@/lib/hand";
import { Hand } from "./Hand";

/** An illustration of 149 values, not real model data. */
const MEASUREMENTS = Array.from({ length: 149 }, (_, i) => {
  const top = Math.round(82 - 72 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11 + 1)));
  return `M${i + 0.5} 100V${top}`;
}).join("");

function SignLanguage() {
  return (
    <ol className="pipeline">
      <li>
        <div><Hand pose={POSES.open} points={false} /></div>
        <p>Video</p>
      </li>
      <li>
        <div><Hand pose={POSES.open} /></div>
        <p>21 points per hand</p>
      </li>
      <li>
        <div>
          <svg className="measurements" viewBox="0 0 149 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={MEASUREMENTS} />
          </svg>
        </div>
        <p>149 measurements</p>
      </li>
      <li>
        <div className="result">1 of 40</div>
        <p>Recognised sign</p>
      </li>
    </ol>
  );
}

function LinkFlow() {
  return (
    <div className="flow">
      <ul>
        <li>Web dashboard</li>
        <li>Phone share sheet</li>
        <li>WhatsApp</li>
      </ul>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 16.6C60 16.6 40 50 100 50M0 50H100M0 83.4C60 83.4 40 50 100 50" />
      </svg>
      <p>Summary, type and topic</p>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 50H100" />
      </svg>
      <p>Your Notion</p>
    </div>
  );
}

function Checks({ count, label }: { count: number; label: string }) {
  return (
    <div>
      <div className="ticks" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <i key={i} />)}
      </div>
      <p>{count} {label}</p>
    </div>
  );
}

export function Visual({ kind }: { kind: ProjectVisual }) {
  switch (kind) {
    case "sign":
      return <SignLanguage />;
    case "nomad":
      return (
        <Image
          className="screenshot"
          src={nomadai}
          alt="NomadAI home page with a form for choosing a destination and dates"
          sizes="(max-width: 860px) 100vw, 680px"
          placeholder="blur"
        />
      );
    case "link":
      return <LinkFlow />;
    case "audit":
      return (
        <div className="checks">
          <Checks count={24} label="interface checks" />
          <Checks count={13} label="integration checks" />
        </div>
      );
  }
}
