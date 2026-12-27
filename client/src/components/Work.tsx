import { ProjectSketch } from "./ProjectSketch";
import { useState } from "react";
import { ArrowUpRight, Bot, Orbit, Plane, Cpu, Search, Github } from "lucide-react";
import { engineeringProjects, type EngineeringProject } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";

const fields = {
  Robotics: {
    icon: Bot,
    ids: [
      "autonomous-mobile-robot",
      "hybrid-navigation-system",
      "warehouse-picking",
      "smart-surveillance-robot",
      "articulate-x",
    ],
  },
  UAV: { icon: Plane, ids: ["aerothon-2026", "agridrone-audit", "catapult-launcher", "autonomous-drone"] },
  Space: { icon: Orbit, ids: ["ice-path", "deepspace-anomaly"] },
  Automation: { icon: Cpu, ids: ["smart-room-occupancy"] },
};
const categories = Object.entries(fields);
const featured = ["aerothon-2026", "autonomous-mobile-robot", "ice-path", "agridrone-audit"];
const projects = [
  ...featured.map((id) => engineeringProjects.find((p) => p.id === id)!),
  ...engineeringProjects.filter((p) => !featured.includes(p.id)),
];

export function Work({ inspect }: { inspect: (project: EngineeringProject) => void }) {
  const [field, select] = useState("All");
  const [query, search] = useState("");
  const [expanded, expand] = useState(false);
  const normalized = (s: string) =>
    s
      .toLowerCase()
      .replace(/ros\s*2/g, "ros2")
      .trim();
  const filtered = projects.filter(
    (p) =>
      (field === "All" || fields[field as keyof typeof fields].ids.includes(p.id)) &&
      normalized([p.title, p.description, ...p.stack].join(" ")).includes(normalized(query)),
  );
  const limit = field === "All" && !query && !expanded ? 4 : filtered.length;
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
              type="search"
              value={query}
              aria-label="Search projects and tools"
              placeholder="Search projects or tools"
              onChange={(e) => search(e.target.value)}
            />
          </label>
        </div>
        <div className="grid md:grid-cols-2 gap-5" aria-live="polite">
          {filtered.slice(0, limit).map((p) => {
            const [name, { icon: Icon }] = categories.find(([, group]) => group.ids.includes(p.id)) ?? [
              "Engineering",
              { icon: Cpu },
            ];
            const repo = p.buttons.find((b) => b.link?.includes("github.com/") && b.label.includes("Repo"));
            return (
              <article className="work" key={p.id}>
                <div className="caption flex items-center gap-3">
                  <Icon size={22} />
                  {name}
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
                  <button aria-label={"View " + p.title} onClick={() => inspect(p)}>
                    View details <ArrowUpRight size={16} />
                  </button>
                  {repo && (
                    <a aria-label={p.title + " repository"} href={repo.link}>
                      <Github size={16} />
                      Repository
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
              }}
            >
              Clear filters
            </button>
          </p>
        )}
        {field === "All" && !query && (
          <button
            className="more"
            aria-expanded={expanded}
            onClick={() => {
              if (expanded) document.querySelector("#projects")?.scrollIntoView();
              expand(!expanded);
            }}
          >
            {expanded ? "Show featured projects" : "View all " + projects.length + " projects"}
          </button>
        )}
      </div>
    </section>
  );
}
