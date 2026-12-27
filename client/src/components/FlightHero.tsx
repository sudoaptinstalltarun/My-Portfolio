import { ArrowDownRight, GitMerge, ArrowUpRight } from "lucide-react";

function Airframe() {
  return (
    <svg viewBox="-310 -265 620 530" aria-hidden="true" className="w-full">
      <defs>
        <linearGradient id="metal" x2="1" y2="1">
          <stop stopColor="#94cddd"/><stop offset=".28" stopColor="#294855"/>
          <stop offset=".7" stopColor="#091923"/><stop offset="1" stopColor="#427688"/>
        </linearGradient>
        <pattern id="mesh" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#71eaff" opacity=".14"/>
        </pattern>
      </defs>
      <circle r="244" fill="url(#mesh)"/>
      <g fill="none" stroke="#68e2ff" opacity=".42">
        <circle r="243" strokeDasharray="1 7" strokeWidth="6"/>
        <circle r="220"/><circle r="140" strokeDasharray="5 7"/>
        <path d="M-289 0H289M0-255V255" strokeDasharray="3 6"/>
        <path d="M-244-22v44M244-22v44M-22-244h44M-22 244h44" strokeWidth="3"/>
      </g>
      <g transform="rotate(-14)" stroke="#99eeff" strokeLinejoin="round" fill="url(#metal)">
        {[-1,1].flatMap(x => [-1,1].map(y => (
          <g key={x+":"+y} transform={`scale(${x} ${y})`}>
            <path d="M24 43L132 121L153 104L41 22Z"/>
            <path d="M51 45L128 105M57 41L134 101" stroke="#7fc3d7"/>
            <g transform="translate(145 112)">
              <circle r="89" fill="#36dbff" fillOpacity=".05" strokeOpacity=".55"/>
              <circle r="81" fill="none" strokeDasharray="2 6" opacity=".4"/>
              <circle r="20"/><circle r="15" fill="#06202e"/>
              <g className="rotor">
                <path d="M0 0Q-44-21-82-6L-79 3L0 6Q46 22 82 6L79-3L0-6Z" fill="#428199" fillOpacity=".68"/>
              </g>
              <circle r="7" fill="#79f4ff"/>
            </g>
          </g>
        )))}
        <path d="M-32-86H32L53-50L43 55L26 86H-26L-43 55L-53-50Z"/>
        <path d="M-26-69H26L37-43L28 52L16 70H-16L-28 52L-37-43Z" fill="#0b202c"/>
        <path d="M-18-40L0-53L18-40M-18-31L0-44L18-31" fill="none" strokeWidth="4" stroke="#41eaff"/>
        {Array.from({length:7},(_,i)=><path key={i} d={`M-17 ${i*6}h34`} opacity=".7"/>)}
        <rect x="-16" y="-102" width="32" height="18" rx="5"/>
        <path d="M-10-103h20" strokeWidth="4" stroke="#4df5ff"/>
      </g>
    </svg>
  );
}

const contributions = [
  { repo: "ros-controls/ros2_controllers", id: 2908, title: "Differential drive controller",
    detail: "Removed a duplicate linear speed limiter allocation and kept initialization inside the existing exception handler." },
  { repo: "ros-navigation/docs.nav2.org", id: 889, title: "Nav2 costmap configuration",
    detail: "Clarified how map resolution and update frequency affect obstacle detail and processing load in Costmap2D." }
];

export function FlightHero() {
  return (
    <>
      <section id="hero" className="flight">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center">
          <div>
            <p className="flight-label">Robotics &amp; UAV development</p>
            <h1 className="font-display font-semibold tracking-tighter my-6">Tarun <span className="text-primary">Kumar</span></h1>
            <p className="text-slate-300 text-lg leading-relaxed max-w-md">
              I build mobile robots that map and navigate indoors, and drones that use computer vision to monitor crops.
            </p>
            <div className="flex flex-wrap gap-3 mt-8 text-sm font-medium">
              <a href="#projects" className="flex items-center gap-2 rounded-full bg-primary text-black px-5 py-3 hover:bg-white">Projects <ArrowDownRight size={17}/></a>
              <a href="#simulators" className="rounded-full border border-white/25 px-5 py-3 hover:border-primary">Try simulators</a>
            </div>
          </div>
          <Airframe/>
        </div>
      </section>
      <section id="contributions" className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl">Open source</h2>
          <a className="text-sm text-primary hover:underline" href="https://github.com/search?type=pullrequests&amp;q=is%3Apr+author%3Asudoaptinstalltarun">All pull requests ↗</a>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {contributions.map(({repo,id,title,detail}) => (
            <a key={repo} href={`https://github.com/${repo}/pull/${id}`} className="rounded-xl border border-white/15 bg-slate-900/40 p-6 hover:border-primary transition-colors">
              <div className="flex items-center gap-2 font-mono text-xs text-primary"><GitMerge size={16}/> Merged · #{id}<ArrowUpRight className="ml-auto" size={17}/></div>
              <h3 className="font-display text-xl mt-4">{title}</h3>
              <p className="text-sm leading-relaxed my-3 text-slate-300">{detail}</p>
              <span className="font-mono text-xs text-slate-400">{repo}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
