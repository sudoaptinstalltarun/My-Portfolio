import { MotionConfig } from "framer-motion";
import { ProjectPage } from "@/components/ProjectModal";
import { engineeringProjects, projectPath } from "@/data/projects";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

// Full page requests have their own static metadata. In-page previews keep Home
// mounted so closing a project restores the visitor's search and scroll position.
const entryPath = location.pathname.replace(/\/$/, "") || "/";
function Router() {
  if (entryPath === "/") return <Home />;
  const project = engineeringProjects.find((p) => projectPath(p) === entryPath);
  return project ? <ProjectPage project={project} /> : <NotFound />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <MotionConfig reducedMotion="user">
          <Router />
        </MotionConfig>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
