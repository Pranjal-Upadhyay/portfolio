import { GuideHand } from "@/components/GuideHand";
import { Hand } from "@/components/Hand";
import { Step } from "@/components/Step";
import { jobs, moreWork, profiles, projects, site, skills } from "@/content";
import { POSES } from "@/lib/hand";

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="rows">
      {rows.map(([term, detail]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: jobs[0].meta[0],
  worksFor: { "@type": "Organization", name: jobs[0].name },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology, Chennai" },
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  sameAs: profiles.map((profile) => profile.href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <header className="site-header wrap">
        <a className="home" href="#top">{site.name}</a>
        <nav aria-label="Main">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href={site.resume}>Résumé</a>
        </nav>
      </header>

      <main className="wrap">
        <section className="opening">
          <div>
            <h1>{site.headline}</h1>
            <p>{site.intro}</p>
            <a className="action" href="#experience">See my work</a>
          </div>
          <div className="slot" data-slot="opening"><Hand pose={POSES.rest} /></div>
        </section>

        <div className="tour" data-tour>
          {/* Repeats each step's own heading beside the hand, so it is hidden from screen readers. */}
          <div className="side" aria-hidden="true">
            <div className="slot" data-slot="tour" />
            <div className="titles">
              {[...jobs, ...projects].map((entry, i) => (
                <div key={entry.id} data-title={i === 0 ? "on" : "next"}>
                  <b>{entry.name}</b>
                  {entry.meta.map((line) => <span key={line}>{line}</span>)}
                </div>
              ))}
            </div>
          </div>
          <div>
            <section id="experience" aria-labelledby="experience-title">
              <h2 id="experience-title" className="sr-only">Experience</h2>
              {jobs.map((job, i) => <Step key={job.id} entry={job} count={i + 1} />)}
            </section>
            <section id="projects" aria-labelledby="projects-title">
              <h2 id="projects-title" className="sr-only">Projects</h2>
              {projects.map((project, i) => <Step key={project.id} entry={project} count={i + 1} />)}
            </section>
          </div>
        </div>

        <section className="closing">
          <div>
            <h2>More work</h2>
            <Rows rows={moreWork} />
          </div>
          <div>
            <h2>Skills and education</h2>
            <Rows rows={skills} />
          </div>
        </section>

        <section id="contact" className="contact">
          <div>
            <h2>{site.contact}</h2>
            <a className="email" href={`mailto:${site.email}`}>{site.email}</a>
            <p className="profiles">
              {profiles.map((profile) => (
                <a key={profile.label} href={profile.href} target="_blank" rel="noopener noreferrer">{profile.label}</a>
              ))}
              <a href={site.resume}>Résumé</a>
            </p>
          </div>
          <div className="slot" data-slot="contact" />
        </section>
      </main>

      <GuideHand />
    </>
  );
}
