import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Wind } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const presets = {
  Unstable: [4.5, 1.2, 0.1],
  Slow: [0.6, 0.1, 0.3],
  Damped: [2.2, 0.4, 2.8],
};
const gains = [
  { name: "Proportional", symbol: "Kp", max: 5, step: 0.1 },
  { name: "Integral", symbol: "Ki", max: 2, step: 0.05 },
  { name: "Derivative", symbol: "Kd", max: 4, step: 0.1 },
];

const initial = () => ({
  y: 5,
  vy: 0,
  integral: 0,
  thrust: 9.81,
  time: 0,
  history: [] as { target: number; actual: number }[],
});
type Flight = ReturnType<typeof initial>;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const dt = 1 / 60;

// Unit-mass vertical motion. Derivative on measurement avoids a kick on target changes.
function advance(p: Flight, target: number, [kp, ki, kd]: number[]) {
  const error = target - p.y;
  const control = 9.81 + kp * error + ki * p.integral - kd * p.vy;
  p.thrust = clamp(control, 0, 25);
  if (control === p.thrust || (control - p.thrust) * error < 0) {
    p.integral = clamp(p.integral + error * dt, -15, 15);
  }
  p.vy += (p.thrust - 9.81 - 0.12 * p.vy) * dt;
  p.y += p.vy * dt;
  if (p.y < 0 || p.y > 30) {
    p.y = clamp(p.y, 0, 30);
    p.vy = 0;
  }
  p.time++;
  if (p.time % 2 === 0) {
    p.history.push({ target, actual: p.y });
    if (p.history.length > 300) p.history.shift();
  }
}

const width = 600;
const height = 292;
const yPos = (altitude: number) => height - 26 - altitude * 8;
function draw(ctx: CanvasRenderingContext2D, p: Flight, target: number) {
  ctx.fillStyle = "#111412";
  ctx.fillRect(0, 0, width, 400);
  ctx.lineWidth = 1;
  const compact = ctx.canvas.clientWidth < 470;
  ctx.font = compact ? "21px monospace" : "14px monospace";
  ctx.strokeStyle = "#2a302b";
  for (let x = 0; x < width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= 30; y += 5) {
    ctx.beginPath();
    ctx.moveTo(44, yPos(y));
    ctx.lineTo(width, yPos(y));
    ctx.stroke();
    ctx.fillStyle = "#b4bdb6";
    ctx.fillText(y + "m", 7, yPos(y) + 4);
  }
  ctx.strokeStyle = "#9be6be";
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(44, yPos(target));
  ctx.lineTo(width, yPos(target));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#9be6be";
  ctx.fillText(
    "TARGET " + target.toFixed(1) + " m",
    width - (compact ? 178 : 126),
    Math.max(22, yPos(target) - 9),
  );
  ctx.save();
  ctx.translate(width / 2, yPos(p.y));
  ctx.fillStyle = "#ff7d43";
  ctx.fillRect(-24, -8, 48, 16);
  for (const direction of [-1, 1]) {
    ctx.save();
    ctx.scale(direction, 1);
    ctx.strokeStyle = "#f6f4ed";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(54, -3);
    ctx.lineTo(54, -12);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(12, 7);
    ctx.lineTo(22, 17);
    ctx.lineTo(32, 17);
    ctx.stroke();
    const span = 16 + 12 * Math.cos(p.time * 0.32);
    ctx.fillStyle = "#ff7d43";
    ctx.fillRect(54 - span, -14, 2 * span, 3);
    ctx.strokeStyle = "#bde3ce70";
    for (let n = 0; n < 3; n++) {
      ctx.beginPath();
      ctx.moveTo(45 + 9 * n, 3);
      ctx.lineTo(45 + 9 * n, 4 + p.thrust * (n === 1 ? 1.3 : 0.8));
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.fillStyle = "#20241e";
  ctx.fillRect(-10, -3, 20, 6);
  ctx.restore();
  ctx.fillStyle = "#090b0a";
  ctx.fillRect(0, height, width, 108);
  for (const key of ["target", "actual"] as const) {
    ctx.strokeStyle = key === "target" ? "#9be6be" : "#ff7d43";
    ctx.lineWidth = 2;
    ctx.beginPath();
    p.history.forEach((sample, i) => ctx.lineTo(i * 2, 391 - sample[key] * 3));
    ctx.stroke();
  }
}

export function PidSimulator() {
  const screen = useRef<HTMLCanvasElement>(null);
  const flight = useRef(initial());
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(!!reduced);
  const [target, setTarget] = useState(15);
  const [values, setValues] = useState(presets.Damped);
  const [readout, setReadout] = useState({ y: 5, thrust: 9.81 });
  const [revision, refresh] = useState(0);

  useEffect(() => {
    if (reduced) setPaused(true);
  }, [reduced]);
  useEffect(() => {
    const canvas = screen.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const p = flight.current;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    let frame = 0,
      previous = 0,
      accumulator = 0,
      lastReport = 0;
    const paint = () => draw(ctx, p, target);
    paint();
    if (paused) return;
    function loop(now: number) {
      if (previous) accumulator += Math.min(0.1, (now - previous) / 1000);
      previous = now;
      while (accumulator >= dt) {
        advance(p, target, values);
        accumulator -= dt;
      }
      paint();
      if (now - lastReport > 90) {
        setReadout({ y: p.y, thrust: p.thrust });
        lastReport = now;
      }
      frame = requestAnimationFrame(loop);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas.closest(".pid") ?? canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, target, values, revision]);

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const y = ((e.clientY - rect.top) * 400) / rect.height;
    if (y > height) return;
    setTarget(clamp(Math.round((yPos(0) - y) / 4) / 2, 1, 29));
  }
  function reset() {
    flight.current = initial();
    setReadout({ y: 5, thrust: 9.81 });
    refresh((n) => n + 1);
  }
  return (
    <div className="glass pid">
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3>Altitude control</h3>
          <button onClick={() => setPaused(!paused)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
            {paused ? "Run" : "Pause"}
          </button>
        </div>
        <div className="readout">
          <span>
            Altitude<b>{readout.y.toFixed(1)} m</b>
          </span>
          <span>
            Error<b>{(target - readout.y).toFixed(1)} m</b>
          </span>
          <span>
            Thrust<b>{readout.thrust.toFixed(1)} N</b>
          </span>
        </div>
        <canvas
          ref={screen}
          width={1200}
          height={800}
          aria-label="Simulated drone altitude and response over the last ten seconds"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            point(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) point(e);
          }}
        />
        <div className="flex flex-wrap gap-4 mt-3 font-mono text-xs">
          <span className="text-primary">━ Altitude</span>
          <span className="text-[#9be6be]">┄ Target</span>
          <span className="ml-auto">10 s window</span>
        </div>
      </div>
      <div>
        <h3>PID tuning</h3>
        <p>
          Tap the flight area to set a target. Try a wind gust and compare how quickly each preset settles.
        </p>
        <div>
          <output htmlFor="pid-altitude">{target.toFixed(1)} m</output>
          <label htmlFor="pid-altitude">Target altitude</label>
          <input
            type="range"
            id="pid-altitude"
            aria-valuetext={target.toFixed(1) + " metres"}
            min={1}
            max={29}
            step={0.5}
            value={target}
            onChange={(e) => setTarget(+e.target.value)}
          />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {Object.entries(presets).map(([name, params]) => (
            <button
              key={name}
              aria-pressed={params.every((x, i) => x === values[i])}
              onClick={() => {
                setValues(params);
                reset();
                setPaused(false);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        {gains.map(({ name, symbol, max, step }, i) => (
          <div key={symbol}>
            <output htmlFor={symbol}>{values[i].toFixed(2)}</output>
            <label htmlFor={symbol}>
              {name} ({symbol})
            </label>
            <input
              type="range"
              id={symbol}
              min={0}
              max={max}
              step={step}
              value={values[i]}
              onChange={(e) => setValues(values.map((x, j) => (j === i ? +e.target.value : x)))}
            />
          </div>
        ))}
        <div className="grid grid-cols-2 gap-2">
          <button
            className="lab-action"
            onClick={() => {
              flight.current.vy -= 7;
              setPaused(false);
            }}
          >
            <Wind size={16} />
            Wind gust
          </button>
          <button onClick={reset}>
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
