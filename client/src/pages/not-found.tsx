import { ArrowLeft } from "lucide-react";
import { ProjectSketch } from "@/components/ProjectSketch";

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="max-w-xl space-y-6">
        <span className="caption">Tarun Kumar · 404</span>
        <h1 className="text-4xl md:text-6xl font-bold">Page not found</h1>
        <p className="text-muted-foreground">
          This link may have changed. Explore my robotics and UAV projects or get in touch.
        </p>
        <ProjectSketch field="Robotics" id="navigation" />
        <nav className="project-resources" aria-label="Portfolio">
          <a href="/">
            <ArrowLeft size={16} /> Home
          </a>
          <a href="/#projects">Projects</a>
          <a href="/#contact">Contact</a>
        </nav>
      </div>
    </main>
  );
}
