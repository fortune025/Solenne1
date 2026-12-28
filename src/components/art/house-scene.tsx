import { useId } from "react";

/** Placeholder house, drawn from CSS variables so its light can change.
    It is replaced by the filmed sequence when the clips are ready. */

const roof = { top: 292, bottom: 432 };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Solar array corner on the sloping roof: u across, v down, both 0 to 1. */
function onRoof(u: number, v: number) {
  const inset = 40 * (1 - v);
  const left = 790 + inset;
  const right = 1190 - inset;
  return `${(left + (right - left) * u).toFixed(1)},${(roof.top + 16 + v * 104).toFixed(1)}`;
}

const stars = range(46).map((i) => ({
  x: (i * 367) % 1600,
  y: (i * 149) % 400,
  r: 0.8 + ((i * 7) % 5) * 0.25,
}));

function Palm({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="var(--leaf)">
      <path d="M-7 0C-2-90-4-190 10-268l9 2C8-186 10-90 9 0z" />
      {[-168, -140, -108, -72, -40, -12, 14].map((angle) => (
        <path
          key={angle}
          transform={`translate(14 -266) rotate(${angle})`}
          d="M0 0C38-26 92-24 132 22 92 4 44 4 0 8z"
        />
      ))}
    </g>
  );
}

export function HouseScene({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--sky-top)" />
          <stop offset="0.8" stopColor="var(--sky-low)" />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="var(--sun)" stopOpacity="0.75" />
          <stop offset="1" stopColor="var(--sun)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${id}sky)`} />
      <g fill="#fff" style={{ opacity: "var(--stars)" }}>
        {stars.map((s) => (
          <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} />
        ))}
      </g>
      <g style={{ transform: "translate(var(--sun-x), var(--sun-y))" }}>
        <circle r="300" fill={`url(#${id}glow)`} />
        <circle r="34" fill="var(--sun)" />
      </g>

      <path
        d="M0 690c180-60 330-40 520-22 260 24 420-46 640-30 180 12 300-20 440-8v270H0z"
        fill="var(--hill)"
      />
      <path d="M0 758h1600v142H0z" fill="var(--ground)" />
      <Palm x={545} y={764} scale={1.25} />
      <Palm x={1435} y={764} scale={1.05} />

      {/* House */}
      <path d="M660 430h640v332H660z" fill="var(--wall)" />
      <path d="M1080 430h220v332h-220z" fill="var(--shade)" />
      <path d={`M622 ${roof.bottom}h716L1226 ${roof.top}H734z`} fill="var(--roof)" />
      <path d="M622 432h716v12H622z" fill="var(--shade)" />

      {/* Solar array */}
      {range(2).flatMap((row) =>
        range(7).map((col) => {
          const [u0, u1] = [(col + 0.03) / 7, (col + 0.97) / 7];
          const [v0, v1] = [row * 0.51, row * 0.51 + 0.48];
          return (
            <polygon
              key={`${row}-${col}`}
              points={[onRoof(u0, v0), onRoof(u1, v0), onRoof(u1, v1), onRoof(u0, v1)].join(" ")}
              fill="var(--panel)"
              stroke="var(--panel-line)"
              strokeWidth="1.5"
            />
          );
        }),
      )}

      {/* Upper windows and balcony */}
      <g fill="var(--glass)" stroke="var(--roof)" strokeWidth="5">
        <path d="M712 482h110v84H712zM886 474h150v116H886zM1130 482h116v84h-116z" />
        <path d="M702 636h150v124H702zM1118 640h140v84h-140z" />
      </g>
      <path d="M767 482v84M961 474v116M1188 482v84M777 636v124M1188 640v84" stroke="var(--roof)" strokeWidth="4" />
      <path d="M862 590h198v12H862z" fill="var(--roof)" />
      <path
        d={range(12).map((i) => `M${868 + i * 17} 548v42`).join("") + "M864 548h194"}
        stroke="var(--roof)"
        strokeWidth="3"
      />
      <path d="M912 640h98v122h-98z" fill="var(--roof)" />
      <path d="M890 616h142v10H890z" fill="var(--shade)" />

      {/* Perimeter wall and planting */}
      <path d="M400 742h474v66H400zM1046 742h500v66h-500z" fill="var(--wall)" />
      <path d="M394 734h486v10H394zM1040 734h512v10h-512z" fill="var(--shade)" />
      <g fill="var(--leaf)">
        <ellipse cx="452" cy="806" rx="74" ry="30" />
        <ellipse cx="566" cy="812" rx="58" ry="22" />
        <ellipse cx="1392" cy="810" rx="88" ry="28" />
        <ellipse cx="1500" cy="814" rx="60" ry="22" />
      </g>
    </svg>
  );
}
