import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Link2, X } from "lucide-react";
import { MermaidDiagram } from "@/components/ui/MermaidDiagram";
import { ProjectSketch } from "./ProjectSketch";
import { projectPath, type EngineeringProject } from "@/data/projects";

function ProjectArticle({
  project,
  standalone = false,
}: {
  project: EngineeringProject;
  standalone?: boolean;
}) {
  const [share, setShare] = useState<"idle" | "copied" | "manual">("idle");
  const figures = project.figures ?? [];
  const url = new URL(projectPath(project), location.origin).href;
  const Heading = standalone ? "h2" : "h3";
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setShare("copied");
    } catch {
      setShare("manual");
    }
  }
  return (
    <article className="project-article">
      <div className="flex flex-wrap gap-x-4 gap-y-2 justify-between items-center">
        <p className="caption">
          {project.stage} · {project.date}
        </p>
        <button className="copy-project" onClick={copyLink}>
          <Link2 size={16} aria-hidden />{" "}
          <span aria-live="polite">{share === "copied" ? "Link copied" : "Copy link"}</span>
        </button>
      </div>
      {share === "manual" && (
        <input
          className="w-full rounded bg-black/40 text-sm p-3"
          aria-label="Project link to copy"
          readOnly
          autoFocus
          onFocus={(e) => e.target.select()}
          value={url}
        />
      )}
      <p className="project-summary">{project.description}</p>
      <p className="text-muted-foreground text-sm">
        <strong className="text-white">My role</strong> · {project.role}
      </p>
      <div className="chips flex flex-wrap gap-2">
        {project.stack.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {figures.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 items-start">
          {figures.map((figure) => (
            <figure key={figure.src}>
              <a href={figure.src} target="_blank" rel="noopener noreferrer" className="block">
                <img
                  className={figures.length === 1 ? "occupancy" : "plot"}
                  src={figure.src}
                  alt={figure.caption}
                />
              </a>
              <figcaption className="mt-3 text-sm text-muted-foreground">{figure.caption}</figcaption>
            </figure>
          ))}
          {figures.length === 1 && <ProjectSketch id={project.id} field={project.category} />}
        </div>
      ) : (
        standalone && <ProjectSketch id={project.id} field={project.category} />
      )}
      <div className="grid gap-8 md:grid-cols-2 border-t border-white/15 pt-6">
        <div>
          <Heading>Engineering decisions</Heading>
          <ol className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            {project.engineering.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-primary font-mono">0{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <Heading>System architecture</Heading>
          <div className="rounded-lg p-3 bg-black/25 border border-white/10">
            <MermaidDiagram chart={project.mermaid} />
          </div>
        </div>
      </div>
      <div className="project-resources">
        {project.repository && (
          <a href={project.repository}>
            {project.repoLabel ?? "GitHub repository"} <ArrowUpRight size={16} />
          </a>
        )}
        {project.resources?.map(({ label, link }) => (
          <a key={link} href={link}>
            {label} <ArrowUpRight size={16} />
          </a>
        ))}
        {!standalone && (
          <a href={projectPath(project)} target="_blank" rel="noopener noreferrer">
            Open project page <ArrowUpRight size={16} />
          </a>
        )}
        <a href={"/#contact"}>
          Get in touch <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

export function ProjectPage({ project }: { project: EngineeringProject }) {
  return (
    <main className="spec project-page">
      <nav className="flex justify-between items-center mb-10" aria-label="Project">
        <a className="flex items-center gap-2 text-primary" href="/#projects">
          <ArrowLeft size={18} />
          All projects
        </a>
        <a className="hover:text-primary" href="/">
          Tarun Kumar
        </a>
      </nav>
      <h1>{project.title}</h1>
      <ProjectArticle project={project} standalone />
    </main>
  );
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: EngineeringProject | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element || !project) return;
    const previous = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, [project]);
  if (!project) return null;
  return (
    <dialog
      ref={dialog}
      className="spec"
      aria-labelledby="selected-project"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="custom-scrollbar relative w-full max-w-5xl max-h-[88dvh] overflow-y-auto rounded-xl border border-white/15">
        <header className="sticky top-0 flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4 z-20">
          <h2 id="selected-project" className="text-xl md:text-2xl font-bold">
            {project.title}
          </h2>
          <button
            className="grid place-items-center rounded-full border border-white/20 w-11 h-11 shrink-0"
            aria-label="Close project"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </header>
        <ProjectArticle project={project} />
      </div>
    </dialog>
  );
}
