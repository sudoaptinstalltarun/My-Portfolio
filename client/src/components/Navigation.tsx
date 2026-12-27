import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["projects", "Projects"],
  ["contributions", "Open source"],
  ["simulators", "Lab"],
  ["about", "About"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export function Navigation() {
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      let current = "";
      for (const [id] of links) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < 160) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3)
        current = "contact";
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <nav
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      className="mast"
      aria-label="Main"
    >
      <div className="wrap flex items-center justify-between">
        <a
          className="brand"
          aria-label="tk, Tarun Kumar, back to top"
          href="#hero"
          onClick={() => setOpen(false)}
        >
          <span>tk</span>
        </a>
        <button
          ref={toggle}
          className="lg:hidden p-2"
          aria-controls="menu"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="menu" className={open ? "links show" : "links"}>
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
        <a className="resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Résumé <ArrowUpRight size={16} />
        </a>
      </div>
    </nav>
  );
}
