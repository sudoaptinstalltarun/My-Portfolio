// Illustrative motion studies for the project index. No live telemetry.
const series = (n: number) => Array.from({ length: n }, (_, i) => i);
const accent = "#ff854b";
const chalk = "#d8e1da";
const sea = "#9bc7be";

function Launcher() {
  return (
    <>
      <path d="M66 118H430M153 118L164 87L228 118M303 118L318 51L357 118" opacity=".7" />
      <path d="M120 100L383 35" stroke={accent} strokeWidth="5" />
      <g transform="translate(225 59) rotate(-14)" fill="#394640">
        <path d="M-85 0L-102-29H-88L-61-8L51-8Q82-8 95 3L66 9H-48Z" />
        <path d="M-5-4L-51-36H-30L29-4H-5L-39 29H-63Z" />
        <path d="M98-22V24" stroke={accent} strokeWidth="3" />
      </g>
    </>
  );
}
function Quad() {
  return (
    <g className="float-frame">
      <path d="M140 69L236 94L367 50M155 42L249 80L350 85" stroke={chalk} strokeWidth="5" />
      {[
        [150, 69],
        [367, 50],
        [155, 42],
        [350, 85],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <rect x="-8" y="-14" width="16" height="16" rx="4" fill="#273532" />
          <path d="M0-14V-21" />
          <ellipse cy="-21" rx="62" ry="9" stroke={sea} strokeDasharray="4 4" />
          <path className="blade" d="M-58-21H58" stroke={accent} strokeWidth="3" />
        </g>
      ))}
      <path d="M220 89L204 121H181M272 89L294 121H320" strokeWidth="3" />
      <path d="M190 68L224 53L270 59L300 76L275 99H220Z" fill="#34423d" />
      <path d="M190 68L253 81L300 76M253 81V98" />
      <rect x="232" y="99" width="35" height="23" rx="6" fill="#17201b" />
      <circle cx="252" cy="110" r="7" stroke={accent} strokeWidth="3" />
    </g>
  );
}

function MapRoute() {
  return (
    <>
      <g stroke={sea} strokeWidth="2" opacity=".55">
        <path d="M42 8V123H158M42 55H105V8H220V33M190 125H259V78M143 89V58H235M288 8H380V63H447V9M301 88H330V126H454V90" />
        {series(4).map((i) => (
          <path key={i} d={`M${158 + 19 * i} 13v20M${356 + 19 * i} 92v28`} strokeWidth="7" />
        ))}
      </g>
      <g transform="translate(275 50)">
        <circle r="42" stroke={accent} opacity=".3" />
        <circle r="70" strokeDasharray="3 4" opacity=".25" />
        {series(15).map((i) => (
          <path key={i} d="M0 0L77 0" opacity=".18" transform={`rotate(${24 * i})`} />
        ))}
        <circle r="12" fill={accent} stroke="none" />
        <path d="M-4-6L6 0L-4 6Z" stroke="#17201b" fill="#17201b" />
      </g>
      <path
        className="track"
        d="M80 96V79H119V106H240V50H311V31H353V76H426"
        stroke={accent}
        strokeWidth="3"
        strokeDasharray="8 5"
      />
      <circle cx="80" cy="96" r="6" />
      <circle cx="426" cy="76" r="6" />
    </>
  );
}
function Moon() {
  return (
    <>
      {series(80).map((i) => (
        <circle
          key={i}
          cx={(i * 159) % 500}
          cy={(i * i * 31) % 110}
          r={0.4 + (i % 3) * 0.35}
          stroke="none"
          fill={chalk}
          opacity=".75"
        />
      ))}
      <circle cx="354" cy="42" r="26" fill={chalk} />
      <circle cx="343" cy="36" r="23" fill="#161e1c" stroke="none" />
      {series(12).map((i) => (
        <path
          key={i}
          transform={`translate(0 ${i * 5})`}
          d="M0 95Q48 77 102 88T212 75T356 97T500 78"
          stroke={sea}
          opacity={1 - i * 0.06}
          fill="#192320"
        />
      ))}
      <path
        d="M145 111L178 94L277 86L313 119L422 105"
        stroke={accent}
        strokeWidth="2"
        strokeDasharray="6 4"
        className="track"
      />
      {[
        [145, 111],
        [178, 94],
        [277, 86],
        [313, 119],
        [422, 105],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="4" stroke={accent} fill="#191e19" />
      ))}
    </>
  );
}
function Field() {
  return (
    <>
      <g transform="rotate(-22 250 70)">
        {series(16).map((i) => (
          <path
            key={i}
            d={`M-30 ${i * 22 - 100}h570`}
            stroke={sea}
            opacity=".52"
            strokeWidth="10"
            strokeDasharray="2 3"
          />
        ))}
      </g>
      {[
        [89, 41, 65],
        [223, 68, 89],
        [355, 20, 56],
      ].map(([x, y, w]) => (
        <g key={x} transform={`translate(${x} ${y})`} stroke={accent}>
          <rect width={w} height="54" fill={accent} fillOpacity=".08" strokeWidth="2" />
          <path d={`M${w / 2} 17v20m-10-10h20`} />
        </g>
      ))}
      <path className="sweep" d="M54 0V140" stroke={chalk} strokeWidth="2" />
    </>
  );
}
function Arm() {
  return (
    <>
      <circle cx="232" cy="72" r="102" opacity=".24" strokeDasharray="4 5" />
      <path d="M107 126H380M144 126V110H208V126M176 110L239 31L314 64V81" stroke={chalk} strokeWidth="4" />
      <path d="M162 110L229 25L246 18L320 55L307 75L241 48L191 110Z" fill="#34423d" />
      {[
        [176, 110],
        [239, 31],
        [314, 64],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="11" stroke={accent} fill="#19201b" strokeWidth="4" />
      ))}
      <path d="M295 100V84H333V100" strokeWidth="4" />
      <rect x="302" y="99" width="24" height="26" fill={accent} stroke="none" />
    </>
  );
}
function Signal() {
  return (
    <>
      {series(4).map((i) => (
        <path key={i} d={`M28 ${26 + i * 30}h444`} opacity=".18" />
      ))}
      <polyline
        points={series(151)
          .map(
            (i) =>
              `${25 + 3 * i},${70 + Math.sin(i * 0.4) * (14 + Math.sin(i * 0.15) * 7) + (i === 94 ? -57 : 0)}`,
          )
          .join(" ")}
        stroke={sea}
        strokeWidth="2"
      />
      <rect x="282" y="12" width="50" height="110" stroke={accent} fill={accent} fillOpacity=".1" />
      <path className="sweep" d="M54 0V140" stroke={chalk} strokeWidth="2" />
    </>
  );
}
export function ProjectSketch({ id, field }: { id: string; field: string }) {
  const Sketch =
    id === "catapult-launcher"
      ? Launcher
      : id === "agridrone-audit"
        ? Field
        : id === "ice-path"
          ? Moon
          : id === "articulate-x"
            ? Arm
            : field === "Robotics"
              ? MapRoute
              : field === "UAV"
                ? Quad
                : Signal;
  return (
    <svg
      className="sketch"
      viewBox="0 0 500 140"
      aria-hidden="true"
      fill="none"
      stroke={chalk}
      strokeWidth="1.25"
      strokeLinejoin="round"
    >
      <Sketch />
    </svg>
  );
}
