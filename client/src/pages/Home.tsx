import { motion, useScroll, useSpring } from "framer-motion";
import { Work } from "@/components/Work";
import { Contributions, FlightHero } from "@/components/FlightHero";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  Cpu,
  Plane,
  Code2,
  Database,
  MapPin,
  Phone,
  ExternalLink,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { engineeringProjects, projectPath, type EngineeringProject } from "@/data/projects";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";
import { ProjectModal } from "@/components/ProjectModal";
import { useEffect, useState } from "react";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { PidSimulator } from "@/components/PidSimulator";
import { PathVisualizer } from "@/components/PathVisualizer";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { HardwareGallery } from "@/components/HardwareGallery";
import { useSkills, useExperience, useEducation, useCertifications, useContact } from "@/hooks/use-portfolio";
import profileImg from "@assets/482024-01-25_15-28-17_1771426037578.jpg";

import { Magnetic } from "@/components/Magnetic";

export default function Home() {
  const { data: skills = [] } = useSkills();
  const { data: experience = [] } = useExperience();
  const { data: education = [] } = useEducation();
  const { data: certifications = [] } = useCertifications();
  const { mutate: sendMessage, isPending, isError } = useContact();

  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);
  useEffect(() => {
    // The section content is rendered by React after the browser's first fragment lookup.
    const target = document.getElementById(window.location.hash.slice(1));
    let cancelled = false;
    if (target) {
      document.fonts.ready.then(() => {
        if (!cancelled && location.hash === "#" + target.id) {
          target.scrollIntoView({ behavior: "instant" });
        }
      });
    }
    const restore = () => {
      setSelectedProject(engineeringProjects.find((p) => projectPath(p) === location.pathname) ?? null);
    };
    window.addEventListener("popstate", restore);
    return () => {
      cancelled = true;
      window.removeEventListener("popstate", restore);
    };
  }, []);
  useEffect(() => {
    if (!selectedProject) return;
    const previousTitle = document.title;
    const listPosition = window.scrollY;
    document.title = selectedProject.title + " | Tarun Kumar";
    return () => {
      document.title = previousTitle;
      // History traversal can move focus to the body after a native dialog closes.
      const trigger = document.querySelector<HTMLAnchorElement>(
        '.details-link[href="' + projectPath(selectedProject) + '"]',
      );
      requestAnimationFrame(() => {
        if (document.querySelector("dialog[open]")) return;
        // Returning to /#projects can otherwise jump to the section heading.
        window.scrollTo({ top: listPosition, behavior: "instant" });
        if (document.activeElement === document.body) trigger?.focus({ preventScroll: true });
      });
    };
  }, [selectedProject]);
  const [sandboxTab, setSandboxTab] = useState<"pid" | "astar" | "hardware" | "research">("pid");
  const openProjectDetails = (project: EngineeringProject) => {
    history.pushState({ project: project.id }, "", projectPath(project));
    setSelectedProject(project);
  };

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = (data: InsertContactMessage) => {
    const sent = form.getValues();
    sendMessage(data, {
      onSuccess: () => {
        const current = form.getValues();
        if (current.name === sent.name && current.email === sent.email && current.message === sent.message) {
          form.reset();
        }
      },
    });
  };

  const makeDraft = () => {
    const { name, email, message } = form.getValues();
    const body = encodeURIComponent(message + "\n\n" + name + "\n" + email);
    return "mailto:tarunkotian10@gmail.com?subject=Portfolio%20enquiry&body=" + body;
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navigation />

      <main>
        <FlightHero />
        <Work inspect={openProjectDetails} />
        <Contributions />

        <section id="simulators" className="py-24 border-b border-white/[0.04] bg-white/[0.005]">
          <div className="wrap">
            <SectionHeading
              number="03"
              title="Interactive lab"
              subtitle="Control & navigation"
              alignment="center"
            />

            <div className="tabs" role="group" aria-label="Interactive lab">
              {(
                [
                  { id: "pid", label: "Drone PID" },
                  { id: "astar", label: "A* pathfinding" },
                  { id: "hardware", label: "Hardware" },
                  { id: "research", label: "Case studies" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  aria-pressed={sandboxTab === tab.id}
                  onClick={() => setSandboxTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            {/* Sandbox content area */}
            <div key={sandboxTab} className="lab-view">
              {sandboxTab === "pid" && <PidSimulator />}
              {sandboxTab === "astar" && <PathVisualizer />}
              {sandboxTab === "hardware" && <HardwareGallery />}
              {sandboxTab === "research" && <CaseStudiesSection />}
            </div>
          </div>
        </section>

        <div id="about">
          <section className="band">
            <div className="wrap">
              <SectionHeading number="04" title="About me" subtitle="Background & skills" />
              {/* Top Grid: Profile Bio & Focus Buttons */}
              <div className="grid lg:grid-cols-12 gap-12 items-center pb-12 border-b border-white/[0.04]">
                <div className="lg:col-span-7 flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-28 h-28 rounded-full overflow-hidden border border-white/[0.08] hover:scale-105 transition-all duration-700 shrink-0 bg-secondary mx-auto sm:mx-0">
                    <img src={profileImg} alt="Tarun Kumar" className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-4 text-center sm:text-left">
                    <h3 className="text-xl font-display font-medium text-white">Tarun Kumar</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed font-light">
                      I’m a final-year Robotics and Automation student at Sahyadri College of Engineering &
                      Management in Mangaluru, graduating in 2027. I test navigation in Gazebo before running
                      ROS 2 and Nav2 on my own mobile robots. At NIT Karnataka, I worked on UAV design and
                      finite element analysis.
                    </p>
                    <div className="flex justify-center sm:justify-start gap-4 pt-1 text-muted-foreground select-none">
                      <a
                        aria-label="GitHub"
                        href="https://github.com/sudoaptinstalltarun"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        aria-label="LinkedIn"
                        href="https://www.linkedin.com/in/tarun-kumar-885542282/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a
                        aria-label="Email"
                        href="mailto:tarunkotian10@gmail.com"
                        className="hover:text-white transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3 select-none">
                  {[
                    { icon: Plane, label: "UAV Systems" },
                    { icon: Code2, label: "Embedded Systems" },
                    { icon: Cpu, label: "Robotics" },
                    { icon: Database, label: "Automation" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 bg-white/[0.02] p-3 rounded border border-white/[0.03] hover:border-white/[0.08] transition-colors"
                    >
                      <item.icon className="w-4 h-4 text-primary shrink-0" />
                      <span className="font-mono text-[11px] uppercase text-muted-foreground tracking-wider">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical skills Stack */}
              <div className="pt-12 space-y-4">
                <h3 className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase block">
                  Technical skills
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {skills.map((skillGroup: any) => (
                    <div
                      key={skillGroup.id}
                      className="border border-white/[0.05] rounded-lg p-5 bg-black/40 space-y-3 hover:border-white/[0.1] transition-colors flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <h4 className="font-mono text-[11px] uppercase text-primary font-bold tracking-wider">
                          {skillGroup.category}
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {skillGroup.items.map((skill: string) => (
                            <span key={skill} className="skill-badge rounded-sm">
                              <span className="skill-badge-text block px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
                                {skill}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Stack */}
              <div className="pt-12 space-y-4">
                <h3 className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase block">
                  Education
                </h3>
                <div className="border border-white/[0.05] rounded-lg bg-black/40 divide-y divide-white/[0.05]">
                  {education.map((edu: any) => (
                    <div
                      key={edu.id}
                      className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <h4 className="text-sm font-semibold text-white tracking-tight leading-tight">
                          {edu.institution}
                        </h4>
                        <p className="text-[11px] font-mono text-muted-foreground uppercase mt-1 tracking-tight">
                          {edu.degree}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-primary font-bold shrink-0">
                        {edu.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications Stack */}
              <div className="pt-12 space-y-4">
                <h3 className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase block">
                  Certifications
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {certifications.map((cert: any) => {
                    const content = (
                      <>
                        <div className="space-y-2">
                          <span className="text-xs font-medium text-white leading-snug group-hover:text-primary transition-colors flex justify-between items-start gap-2">
                            {cert.title}
                            {cert.link && (
                              <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary shrink-0 mt-1 transition-colors" />
                            )}
                          </span>
                          <span className="text-[11px] font-mono text-muted-foreground uppercase block tracking-tight">
                            {cert.issuer}
                          </span>
                        </div>
                        <div className="pt-4 border-t border-white/[0.02] mt-4 flex items-center justify-between">
                          {cert.credentialId && (
                            <span className="text-[11px] font-mono text-muted-foreground">
                              {cert.credentialId}
                            </span>
                          )}
                          <span className="text-[11px] font-mono text-primary font-bold ml-auto">
                            {cert.date}
                          </span>
                        </div>
                      </>
                    );

                    return cert.link ? (
                      <a
                        key={cert.id}
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-white/[0.05] rounded-lg p-5 bg-black/40 hover:border-primary/20 hover:bg-black/60 transition-all flex flex-col justify-between cursor-pointer group"
                      >
                        {content}
                      </a>
                    ) : (
                      <div
                        key={cert.id}
                        className="border border-white/[0.05] rounded-lg p-5 bg-black/40 hover:border-white/[0.1] transition-colors flex flex-col justify-between"
                      >
                        {content}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>

        <section id="experience" className="py-24 border-b border-white/[0.04]">
          <div className="wrap">
            <SectionHeading
              number="05"
              title="Work experience"
              subtitle="Internships & teams"
              alignment="left"
            />

            <div className="grid lg:grid-cols-12 gap-12 items-start mt-8">
              <div className="lg:col-span-7">
                <ExperienceTimeline experiences={experience} />
              </div>

              <div className="lg:col-span-5 min-w-0 space-y-6 lg:sticky lg:top-24">
                <InteractiveTerminal />

                <div className="p-6 rounded-lg border border-white/[0.06] bg-[#0c0c0c] flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                      Résumé
                    </h3>
                    <p className="text-[11px] text-muted-foreground font-light">Complete technical details</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 rounded-full px-4 border-white/[0.08] text-white hover:bg-white/5 font-mono text-[11px] tracking-wider uppercase select-none shadow-none"
                    asChild
                  >
                    <a href="/resume.pdf" download="Tarun-Kumar-Resume.pdf">
                      <Download className="w-3.5 h-3.5 mr-2" /> Download
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-24">
          <div className="wrap">
            <SectionHeading
              number="06"
              title="Let’s work together"
              subtitle="Get In Touch"
              alignment="center"
            />

            <div className="grid lg:grid-cols-12 gap-12 items-stretch mt-8">
              <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
                <div className="space-y-4 text-left">
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    I’m available immediately for robotics and UAV internships. I also welcome open-source
                    collaborations.
                  </p>
                  <div className="divide-y divide-white/[0.05]">
                    {[
                      {
                        icon: Mail,
                        label: "Email",
                        info: "tarunkotian10@gmail.com",
                        href: "mailto:tarunkotian10@gmail.com",
                      },
                      { icon: Phone, label: "Phone", info: "+91 8618447140", href: "tel:+918618447140" },
                      {
                        icon: MapPin,
                        label: "LOCATION",
                        info: "Mangaluru, India",
                        href: "https://maps.google.com/?q=Mangaluru,India",
                      },
                    ].map((item) => (
                      <div key={item.label} className="py-3 flex items-center gap-4">
                        <div className="p-2 bg-white/5 border border-white/[0.03] rounded-sm text-muted-foreground shrink-0">
                          <item.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
                            {item.label}
                          </span>
                          <a
                            href={item.href}
                            className="text-xs font-mono font-medium text-white hover:text-primary transition-colors"
                          >
                            {item.info}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <form
                className="message lg:col-span-7"
                aria-label="Contact Tarun"
                onSubmit={form.handleSubmit(onSubmit)}
              >
                <label>
                  Name
                  <Input required maxLength={120} autoComplete="name" {...form.register("name")} />
                </label>
                <label>
                  Email
                  <Input
                    required
                    maxLength={254}
                    autoComplete="email"
                    type="email"
                    {...form.register("email")}
                  />
                </label>
                <label>
                  Message
                  <Textarea
                    required
                    maxLength={5000}
                    rows={5}
                    placeholder="What are you working on?"
                    {...form.register("message")}
                  />
                </label>
                <p role="alert">{Object.values(form.formState.errors)[0]?.message}</p>
                {isError && (
                  <div role="alert">
                    Delivery couldn’t be confirmed. Your message is still here.{" "}
                    <a
                      className="underline"
                      href="mailto:tarunkotian10@gmail.com"
                      onClick={(e) => {
                        e.currentTarget.href = makeDraft();
                      }}
                    >
                      Open your draft in an email app
                    </a>
                  </div>
                )}
                <button disabled={isPending}>{isPending ? "Sending…" : "Send message ↗"}</button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-primary/20 bg-[#020202] py-12">
        <div className="wrap flex flex-col md:flex-row items-center justify-between gap-6">
          <a className="text-sm text-primary" href="#hero">
            Back to top ↑
          </a>
          <div className="flex items-center gap-6 select-none">
            <Magnetic>
              <a
                aria-label="GitHub"
                href="https://github.com/sudoaptinstalltarun"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                aria-label="LinkedIn"
                href="https://www.linkedin.com/in/tarun-kumar-885542282/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </Magnetic>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full border border-white/[0.08] text-white hover:bg-white/5 font-mono text-[11px] tracking-wider uppercase ml-4 h-8 px-4"
              asChild
            >
              <a aria-label="Email" href="mailto:tarunkotian10@gmail.com">
                Email
              </a>
            </Button>
          </div>

          <p className="flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase text-muted-foreground select-none">
            © {new Date().getFullYear()} Tarun Kumar
          </p>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => history.back()} />
    </div>
  );
}
