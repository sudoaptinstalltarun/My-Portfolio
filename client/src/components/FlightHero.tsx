import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { ArrowDownRight, GitPullRequest, Pause, Play, GitMerge, ArrowUpRight } from "lucide-react";

function Airframe({ ground }: { ground: boolean }) {
  return (
    <svg viewBox="-310 -265 620 530" aria-hidden="true" className="w-full">
      <defs>
        <linearGradient id="metal" x2="1" y2="1">
          <stop stopColor="#dae0da" />
          <stop offset=".28" stopColor="#444b4a" />
          <stop offset=".7" stopColor="#141715" />
          <stop offset="1" stopColor="#555e5c" />
        </linearGradient>
        <pattern id="mesh" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#262a25" opacity=".14" />
        </pattern>
      </defs>
      <circle r="182" fill="#ff601e" />
      <circle r="244" fill="url(#mesh)" />
      <g fill="none" stroke="#272a25" opacity=".42">
        <circle r="243" strokeDasharray="1 7" strokeWidth="6" />
        <circle r="220" />
        <circle r="140" strokeDasharray="5 7" />
        <path d="M-289 0H289M0-255V255" strokeDasharray="3 6" />
        <path d="M-244-22v44M244-22v44M-22-244h44M-22 244h44" strokeWidth="3" />
      </g>
      {ground ? (
        <g transform="rotate(22)" fill="url(#metal)" stroke="#161915" strokeWidth="3">
          {[-1, 1].map((x) => (
            <g key={x} transform={`scale(${x} 1)`}>
              {[-112, 0, 112].map((y) => (
                <g key={y} transform={`translate(129 ${y})`}>
                  <rect x="-28" y="-48" width="56" height="96" rx="9" fill="#191c19" />
                  {Array.from({ length: 9 }, (_, i) => (
                    <path key={i} d={`M-24 ${i * 10 - 41}l24 4 24-4`} stroke="#636760" />
                  ))}
                </g>
              ))}
            </g>
          ))}
          <rect x="-103" y="-178" width="206" height="356" rx="23" />
          <rect x="-87" y="-158" width="174" height="316" rx="12" fill="#252a27" />
          <rect x="-48" y="-189" width="96" height="46" rx="6" />
          <circle cy="-42" r="68" />
          <circle cy="-42" r="51" fill="#161916" />
          <g className="lidar">
            <path d="M0-42L-111-200H111Z" fill="#faffdc" opacity=".36" stroke="none" />
            <path d="M0-42V-222" stroke="#fff" />
          </g>
          <circle cy="-42" r="17" fill="#ff6422" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M-60 ${i * 12 + 49}h120`} stroke="#878b80" />
          ))}
        </g>
      ) : (
        <g transform="rotate(-14)" stroke="#111613" strokeWidth="2" strokeLinejoin="round" fill="url(#metal)">
          {[-1, 1].flatMap((x) =>
            [-1, 1].map((y) => (
              <g key={x + ":" + y} transform={`scale(${x} ${y})`}>
                <path d="M24 43L132 121L153 104L41 22Z" />
                <path d="M51 45L128 105M57 41L134 101" stroke="#cdd4ce" />
                <g transform="translate(145 112)">
                  <circle r="89" fill="#ff541c" fillOpacity=".05" strokeOpacity=".55" />
                  <circle r="81" fill="none" strokeDasharray="2 6" opacity=".4" />
                  <circle r="20" />
                  <circle r="15" fill="#111513" />
                  <g className="rotor">
                    <path
                      d="M0 0Q-44-21-82-6L-79 3L0 6Q46 22 82 6L79-3L0-6Z"
                      fill="#151614"
                      fillOpacity=".94"
                    />
                  </g>
                  <circle r="7" fill="#ff5519" />
                </g>
              </g>
            )),
          )}
          <path d="M-32-86H32L53-50L43 55L26 86H-26L-43 55L-53-50Z" />
          <path d="M-26-69H26L37-43L28 52L16 70H-16L-28 52L-37-43Z" fill="#202421" />
          <path d="M-18-40L0-53L18-40M-18-31L0-44L18-31" fill="none" strokeWidth="4" stroke="#ff581b" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M-17 ${i * 6}h34`} stroke="#aaaaa2" opacity=".7" />
          ))}
          <rect x="-16" y="-102" width="32" height="18" rx="5" />
          <path d="M-10-103h20" strokeWidth="4" stroke="#ff591a" />
        </g>
      )}
    </svg>
  );
}

const contributions = [
  {
    repo: "ros-controls/ros2_controllers",
    id: 2908,
    title: "Differential drive controller",
    detail:
      "Removed a duplicate linear speed limiter allocation and kept initialization inside the existing exception handler.",
  },
  {
    repo: "ros-navigation/docs.nav2.org",
    id: 889,
    title: "Nav2 costmap configuration",
    detail:
      "Clarified how map resolution and update frequency affect obstacle detail and processing load in Costmap2D.",
  },
];

export function FlightHero() {
  const [ground, switchMode] = useState(false);
  const [paused, pause] = useState(false);
  return (
    <section id="hero" className={paused ? "paused" : ""}>
      <div className="wrap hero-grid">
        <div className="intro">
          <span className="caption">Mangaluru, India</span>
          <h1>
            Tarun <br />
            Kumar<span>.</span>
          </h1>
          <h2>Robotics &amp; UAV developer</h2>
          <p>
            I build robots that navigate indoors and drones that survey crops. I contribute to ROS 2 through
            ros2_controllers and Nav2.
          </p>
          <span className="availability">Available immediately for internships</span>
          <div className="flex flex-wrap gap-3">
            <a className="solid" href="#projects">
              View projects <ArrowDownRight size={18} />
            </a>
            <a href="#simulators">
              Try simulators <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <figure
          className="drawing"
          aria-label={ground ? "Six-wheeled rover with LiDAR" : "Quadcopter with counter-rotating propellers"}
        >
          <div key={String(ground)} className="model">
            <Airframe ground={ground} />
          </div>
          <figcaption>
            <div role="group" aria-label="Choose an illustration">
              {["UAV", "Rover"].map((name, i) => (
                <button key={name} aria-pressed={ground === !!i} onClick={() => switchMode(!!i)}>
                  {name}
                </button>
              ))}
            </div>
            <button className="pause" onClick={() => pause(!paused)}>
              {paused ? <Play size={14} /> : <Pause size={14} />} {paused ? "Play" : "Pause"}
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Contributions() {
  return (
    <section id="contributions" className="band">
      <div className="wrap">
        <SectionHeading number="02" title="Open source" subtitle="ROS 2 contributions" />
        <div className="grid gap-4 md:grid-cols-2">
          {contributions.map(({ repo, id, title, detail }) => (
            <a className="work" key={id} href={`https://github.com/${repo}/pull/${id}`}>
              <div className="caption flex gap-2 items-center">
                <GitMerge size={19} /> Merged · #{id}
                <ArrowUpRight className="ml-auto" />
              </div>
              <h3>{title}</h3>
              <p>{detail}</p>
              <span className="font-mono text-sm">{repo}</span>
            </a>
          ))}
        </div>
        <a className="proposal" href="https://github.com/ros-controls/ros2_control/pull/3960">
          <GitPullRequest size={20} />
          <span>ros2_control #3960</span>
          <strong>Proposed a fix for sleep timing tests that fail intermittently under CPU load.</strong>
          <ArrowUpRight size={18} />
        </a>
        <a
          className="more"
          href="https://github.com/search?type=pullrequests&amp;q=is%3Apr+author%3Asudoaptinstalltarun"
        >
          All pull requests ↗
        </a>
      </div>
    </section>
  );
}
