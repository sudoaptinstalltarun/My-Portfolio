import { ProjectSketch } from "./ProjectSketch";
import { useRef, useState } from "react";
import { ArrowUpRight, Bot, Orbit, Plane, Cpu, Search, Github } from "lucide-react";
import { engineeringProjects, projectPath, matchesSearch, type EngineeringProject } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";

const fields = { Robotics: Bot, UAV: Plane, Space: Orbit, Automation: Cpu };
export function Work({ inspect }: { inspect: (project: EngineeringProject) => void }) {
  const [field, select] = useState("All");
  const [query, search] = useState("");
  const [expanded, expand] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const term = query.trim();
  const filtered = engineeringProjects.filter(
    (p) => (field === "All" || p.category === field) && matchesSearch(p, term),
  );
  const limit = field === "All" && !term && !expanded ? 4 : filtered.length;
  return (
    <section id="projects" className="band">
      <div className="wrap">
        <SectionHeading number="01" title="Projects" subtitle="Design, simulation & hardware" />
        <div className="filters">
          <div role="group" aria-label="Filter by discipline" className="flex flex-wrap gap-2">
            {["All", ...Object.keys(fields)].map((name) => (
              <button key={name} aria-pressed={field === name} onClick={() => select(name)}>
                {name}
              </button>
            ))}
          </div>
          <label>
            <Search size={16} />
            <input
              ref={searchInput}
              type="search"
              value={query}
              aria-label="Search projects and tools"
              placeholder="Search projects or tools"
              onChange={(e) => search(e.target.value)}
            />
          </label>
        </div>
        <div role="status" className="sr-only">
          {filtered.length} matching projects
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.slice(0, limit).map((p) => {
            const name = p.category;
            const Icon = fields[name];
            return (
              <article className="work" key={p.id}>
                <div className="caption flex items-center gap-3">
                  <Icon size={22} />
                  {name}
                  <span className="ml-auto text-muted-foreground">{p.date}</span>
                </div>
                <ProjectSketch id={p.id} field={name} />
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="chips">
                  {Array.from(new Set(p.stack))
                    .slice(0, 4)
                    .map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                </div>
                <div className="work-actions">
                  <a
                    className="details-link"
                    href={projectPath(p)}
                    aria-label={"View details for " + p.title}
                    onClick={(event) => {
                      if (
                        event.metaKey ||
                        event.ctrlKey ||
                        event.shiftKey ||
                        event.altKey ||
                        event.button !== 0
                      )
                        return;
                      event.preventDefault();
                      inspect(p);
                    }}
                  >
                    View details <ArrowUpRight size={16} />
                  </a>
                  {p.repository && (
                    <a aria-label={(p.repoLabel ?? "Repository") + " for " + p.title} href={p.repository}>
                      <Github size={16} />
                      {p.repoLabel ?? "Repository"}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {!filtered.length && (
          <p role="status">
            No matches.{" "}
            <button
              className="text-primary"
              onClick={() => {
                select("All");
                search("");
                searchInput.current?.focus();
              }}
            >
              Clear filters
            </button>
          </p>
        )}
        {field === "All" && !term && (
          <button
            className="more"
            aria-expanded={expanded}
            onClick={() => {
              if (expanded) document.querySelector("#projects")?.scrollIntoView();
              expand(!expanded);
            }}
          >
            {expanded ? "Show featured projects" : "View all " + engineeringProjects.length + " projects"}
          </button>
        )}
      </div>
    </section>
  );
}
