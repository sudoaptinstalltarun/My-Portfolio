import React, { useState, useEffect, useRef } from "react";

import { Terminal } from "lucide-react";
import { skills, experience, education } from "../data/portfolio";
import { engineeringProjects } from "../data/projects";

interface ConsoleLine {
  type: "input" | "output" | "error" | "system";
  text: string;
}

export function InteractiveTerminal() {
  const [history, setHistory] = useState<ConsoleLine[]>([
    { type: "system", text: "Tarun Kumar  /  Robotics & UAVs" },
    { type: "system", text: "Choose a shortcut or type help to explore." },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  function run(command: string) {
    if (!command) return;
    setHistory((prev) => [...prev, { type: "input", text: "$ " + command }]);
    setInputVal("");
    setCommandHistory((prev) => [...prev, command]);
    setHistoryIndex(-1);
    processCommand(command);
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(inputVal.trim());
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;

      const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIndex);
      setInputVal(commandHistory[newIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;

      const newIndex = historyIndex + 1;
      if (newIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInputVal("");
      } else {
        setHistoryIndex(newIndex);
        setInputVal(commandHistory[newIndex]);
      }
    }
  };

  const processCommand = (cmd: string) => {
    const parts = cmd.trim().toLowerCase().split(/\s+/);
    const mainCommand = parts[0];
    const args = parts.slice(1);

    const addOutput = (text: string, type: "output" | "error" = "output") => {
      setHistory((prev) => [...prev, { type, text }]);
    };

    switch (mainCommand) {
      case "help":
        addOutput(
          "Available commands:\n" +
            "  about       - Brief summary about me\n" +
            "  skills      - List core engineering expertise\n" +
            "  projects    - Show summary of all projects\n" +
            "  project <id> - Show specific project architecture & execution (e.g. 'project 1')\n" +
            "  prs         - ROS 2 pull requests\n" +
            "  experience  - Show professional history\n" +
            "  education   - Show academic history\n" +
            "  resume      - View / open technical resume PDF\n" +
            "  contact     - Display communication endpoints\n" +
            "  clear       - Clear the terminal screen",
        );
        break;

      case "clear":
        setHistory([]);
        break;

      case "about":
        addOutput(
          "Tarun Kumar — ROS2 Developer & Autonomous Robotics Engineer\n" +
            "----------------------------------------------------------\n" +
            "Final-year Robotics & Automation student at Sahyadri College. Expected graduation in 2027. Available immediately for internships.\n" +
            "I build autonomous systems with navigation capabilities, including SLAM and Nav2. " +
            "I contributed a C++ fix to ros2_controllers and improved the Nav2 Costmap2D documentation.",
        );
        break;

      case "prs":
        addOutput(
          "Merged · ros2_controllers #2908\nMerged · Nav2 docs #889\nProposed · ros2_control #3960\n\nSee Open source for the GitHub links.",
        );
        break;
      case "skills":
        let skillsOutput = "Technical Expertise Categories:\n";
        skills.forEach((group) => {
          skillsOutput += `\n[+] ${group.category}\n    --> ${group.items.join(", ")}\n`;
        });
        addOutput(skillsOutput);
        break;

      case "projects":
        let projOutput =
          "Engineering Projects List:\n" +
          "Use 'project <number>' to inspect details (e.g., 'project 1').\n" +
          "----------------------------------------------------------\n";
        engineeringProjects.forEach((proj, idx) => {
          projOutput += `  [${idx + 1}] ${proj.title}\n      Stack: ${proj.stack.slice(0, 4).join(", ")}...\n`;
        });
        addOutput(projOutput);
        break;

      case "project":
        const idStr = args[0];
        if (!idStr) {
          addOutput("Error: Please specify project index. Example: 'project 1'", "error");
          break;
        }

        const index = args.length === 1 && /^[1-9]\d*$/.test(idStr) ? Number(idStr) - 1 : -1;
        if (index < 0 || index >= engineeringProjects.length) {
          addOutput(
            `Error: Enter one whole project number between 1 and ${engineeringProjects.length}.`,
            "error",
          );
          break;
        }

        const project = engineeringProjects[index];
        let pOutput = `\nProject: ${project.title}\n`;
        pOutput += `Stack:   ${project.stack.join(", ")}\n`;
        pOutput += `Summary: ${project.description}\n\n`;
        pOutput += `Execution Highlights:\n`;
        project.engineering.forEach((bullet, i) => {
          pOutput += `  ${String(i + 1).padStart(2, "0")}_ ${bullet}\n`;
        });
        addOutput(pOutput);
        break;

      case "experience":
        let expOutput = "Professional Timeline:\n";
        experience.forEach((job) => {
          expOutput += `\n* ${job.role} @ ${job.company} (${job.duration})\n  --> ${job.description}\n`;
        });
        addOutput(expOutput);
        break;

      case "education":
        let eduOutput = "Academic Background:\n";
        education.forEach((edu) => {
          eduOutput += `\n* ${edu.degree}\n  ${edu.institution} (${edu.year})\n`;
        });
        addOutput(eduOutput);
        break;

      case "resume":
        addOutput("Opening résumé.pdf…");
        window.open("/resume.pdf", "_blank", "noopener,noreferrer");
        break;

      case "contact":
        addOutput(
          "Communication Endpoints:\n" +
            "----------------------------------------------------------\n" +
            "  Email:      tarunkotian10@gmail.com\n" +
            "  Phone:      +91 8618447140\n" +
            "  GitHub:     github.com/sudoaptinstalltarun\n" +
            "  LinkedIn:   linkedin.com/in/tarun-kumar-885542282/\n" +
            "  Location:   Mangaluru, India",
        );
        break;

      case "sudo":
        if (args.length === 0) {
          addOutput("sudo: command missing. Try 'sudo apt update' or similar.", "error");
        } else if (args[0] === "rm" && args[1] === "-rf") {
          addOutput(
            "Nice try, hackers. Subverting /root deletion sequence. Self-destruct cancelled.",
            "error",
          );
        } else if (args[0] === "apt" && args[1] === "install") {
          const pkg = args.slice(2).join(" ");
          if (pkg.includes("coffee") || pkg.includes("tea")) {
            addOutput(`Retrieving ${pkg}... Error: Coffee/Tea reservoir empty. Go to local kitchen node.`);
          } else {
            addOutput(`sudo: apt install is disabled. System packages are fully up to date.`);
          }
        } else {
          addOutput("tarun_k is not in the sudoers file. This incident will be reported.", "error");
        }
        break;

      default:
        addOutput(`Command not found: '${mainCommand}'. Type 'help' for available system commands.`, "error");
        break;
    }
  };

  return (
    <div
      className="glass border border-white/[0.05] w-full max-w-4xl mx-auto rounded-lg overflow-hidden flex flex-col font-mono text-xs relative shadow-2xl"

      style={{ height: "380px" }}
    >
      <div className="flex items-center gap-2 p-4 text-primary">
        <Terminal size={18} /> Portfolio terminal
      </div>
      <div className="flex flex-wrap gap-2 px-4 pb-4">
        {["help", "skills", "projects", "prs", "clear"].map((command) => (
          <button
            className="border border-white/20 hover:text-primary hover:border-primary py-2 px-2 rounded"
            key={command}
            onClick={() => run(command)}
          >
            {command}
          </button>
        ))}
      </div>
      {/* Terminal logs content */}
      <div
        ref={containerRef}
        onClick={focusInput}
        className="flex-grow p-5 overflow-y-auto bg-black/40 backdrop-blur-md flex flex-col gap-1.5 select-text scrollbar-thin"
      >
        {history.map((line, i) => (
          <div
            key={i}
            className={`whitespace-pre-wrap leading-relaxed ${
              line.type === "input"
                ? "text-white font-bold"
                : line.type === "error"
                  ? "text-red-400 font-semibold"
                  : line.type === "system"
                    ? "text-primary"
                    : "text-muted-foreground"
            }`}
          >
            {line.text}
          </div>
        ))}

        {/* Input prompt */}
        <div className="flex items-center gap-1.5 mt-1 group">
          <span className="text-primary font-bold shrink-0">$</span>
          <div className="flex-grow min-w-0 relative flex items-center">
            <input
              ref={inputRef}
              aria-label="Terminal command"
              type="text"
              placeholder="Type a command"
              autoCapitalize="off"
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent border-none outline-none text-white focus:ring-0 p-0 font-mono caret-primary select-text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={80}
            />
          </div>
          <button
            aria-label="Run command"
            className="border px-2 py-1 rounded text-primary"
            onClick={() => run(inputVal.trim())}
          >
            ↵
          </button>
        </div>
      </div>
    </div>
  );
}
