import { useEffect, useRef, useState } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";

export function MermaidDiagram({ chart }: { chart: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    let cancelled = false;
    const renderChart = async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        if (cancelled) return;
        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          themeCSS:
            ".edgeLabel p, .edgeLabel span {color:#fff !important;background-color:#29352f !important}",
          securityLevel: "strict",
          suppressErrorRendering: true,
          fontFamily: "Arial, sans-serif",
        });
        const { svg } = await mermaid.render("chart-" + crypto.randomUUID(), chart);
        if (!cancelled && container.current) container.current.innerHTML = svg;
      } catch {
        if (!cancelled && container.current) container.current.textContent = "Diagram unavailable.";
      }
    };
    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart]);

  return (
    <div className="w-full min-w-0 relative">
      <div className="flex gap-3 mb-4 items-center text-sm">
        <button aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.5)}>
          <ZoomOut size={18} />
        </button>
        <button onClick={() => setZoom(1)}>Fit</button>
        <button aria-label="Zoom in" disabled={zoom >= 4} onClick={() => setZoom(zoom + 0.5)}>
          <ZoomIn size={18} />
        </button>
        <span className="ml-auto text-muted-foreground font-mono">{zoom * 100}%</span>
      </div>
      <div
        role="region"
        className="overflow-auto max-h-[56vh]"
        tabIndex={0}
        aria-label="Scrollable architecture diagram"
      >
        <div className="mermaid" ref={container} style={{ width: zoom * 100 + "%" }}>
          Loading diagram…
        </div>
      </div>
    </div>
  );
}
