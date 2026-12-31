import type { Entry } from "@/content";
import { Visual } from "./Visual";

/** One job or project. `count` is how many fingers the guide hand holds up. */
export function Step({ entry, count }: { entry: Entry; count: number }) {
  return (
    <article id={entry.id} className="step" data-count={count}>
      <header className="step-title">
        <h3>{entry.name}</h3>
        <p>{entry.meta.join(", ")}</p>
      </header>
      {entry.visual && <div className="visual"><Visual kind={entry.visual} /></div>}
      <p className="lead">{entry.lead}</p>
      <ul className="facts">
        {entry.facts.map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
      <p className="quiet">{entry.tools}</p>
      {entry.link && (
        <a className="action" href={entry.link.href} target="_blank" rel="noopener noreferrer">
          {entry.link.label}
        </a>
      )}
    </article>
  );
}
