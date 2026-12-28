import type { SceneName } from "@/lib/content/types";
import { stageStyle, type Stage } from "./house-palette";
import { HouseScene } from "./house-scene";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Office() {
  return (
    <>
      <rect width="800" height="800" fill="#c9d6da" />
      <path d="M0 660h800v140H0z" fill="#b9b1a2" />
      <path d="M150 270h500v400H150z" fill="#eee7da" />
      <path d="M470 270h180v400H470z" fill="#d6ccbb" />
      <path d="M130 250h540v24H130z" fill="#3d4a56" />
      {range(6).map((i) => (
        <path key={i} d={`M${170 + i * 80} 246l22-52h62l-22 52z`} fill="#1d4468" stroke="#8fb4d0" strokeWidth="2" />
      ))}
      {range(2).flatMap((r) =>
        range(5).map((c) => (
          <rect key={`${r}-${c}`} x={182 + c * 92} y={318 + r * 124} width="66" height="82" fill="#7d99a8" />
        )),
      )}
      <path d="M340 580h120v90H340z" fill="#3d4a56" />
    </>
  );
}

function Warehouse() {
  return (
    <>
      <rect width="800" height="800" fill="#d9ddd6" />
      <path d="M0 640h800v160H0z" fill="#a89f8f" />
      <path d="M60 460h680v190H60z" fill="#e8e1d4" />
      <path d="M30 460L170 250h460l140 210z" fill="#59626a" />
      {range(3).flatMap((r) =>
        range(7).map((c) => {
          const y0 = 274 + r * 60;
          const spread = (y: number) => 200 + (y - 250) * 0.42;
          const at = (u: number, y: number) => 400 + (u - 0.5) * 2 * spread(y);
          const [a, b] = [(c + 0.06) / 7, (c + 0.94) / 7];
          return (
            <polygon
              key={`${r}-${c}`}
              points={`${at(a, y0)},${y0} ${at(b, y0)},${y0} ${at(b, y0 + 50)},${y0 + 50} ${at(a, y0 + 50)},${y0 + 50}`}
              fill="#1d4468"
              stroke="#8fb4d0"
              strokeWidth="2"
            />
          );
        }),
      )}
      <path d="M130 520h150v130H130zM325 520h150v130H325zM520 520h150v130H520z" fill="#8a9298" />
    </>
  );
}

function Battery() {
  return (
    <>
      <rect width="800" height="800" fill="#ddd6ca" />
      <path d="M0 640h800v160H0z" fill="#b5aa99" />
      <path d="M520 0h280v640H520z" fill="#cfc6b7" />
      {range(2).map((i) => (
        <g key={i}>
          <rect x={170 + i * 170} y="330" width="146" height="290" rx="10" fill="#f8f6f1" />
          <path d={`M${190 + i * 170} 372h40`} stroke="#e9a23b" strokeWidth="6" />
        </g>
      ))}
      <rect x="200" y="150" width="250" height="130" rx="10" fill="#10253a" />
      <rect x="226" y="178" width="78" height="46" rx="3" fill="#8fb4d0" />
      <path d="M243 280v50M413 280v50M450 214h170v-130" fill="none" stroke="#5f5c55" strokeWidth="8" />
      <rect x="574" y="300" width="130" height="180" rx="6" fill="#eee9df" />
      <path d="M600 340h78M600 372h78M600 404h78" stroke="#5f5c55" strokeWidth="8" />
    </>
  );
}

const drawings = { office: Office, warehouse: Warehouse, battery: Battery };

/** Fills its positioned parent with temporary artwork. */
export function Scene({ name, stage }: { name: SceneName; stage?: Stage }) {
  if (name === "home" || name === "home-dusk") {
    return (
      <div
        className="absolute inset-0 overflow-hidden"
        style={stageStyle(stage ?? (name === "home" ? "midday" : "dusk"))}
      >
        {/* The house sits right of centre, so portrait crops shift it back. */}
        <HouseScene className="absolute inset-y-0 left-[-60%] h-full w-[160%] max-w-none" />
      </div>
    );
  }
  const Drawing = drawings[name];
  return (
    <svg
      viewBox="0 0 800 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      <Drawing />
    </svg>
  );
}
