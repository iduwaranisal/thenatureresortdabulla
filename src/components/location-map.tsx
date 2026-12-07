export function LocationMap({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden bg-mist ${className}`}
      role="img"
      aria-label="Illustrated map showing The Nature Resort in Aluthwaththa, Dambulla, with distances to the cave temple, Sigiriya, Minneriya and Sigiriya Airport. Open the interactive map for turn-by-turn directions."
    >
      <svg
        viewBox="0 0 800 620"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="map-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F1F5EA" />
            <stop offset="55%" stopColor="#E8F0DF" />
            <stop offset="100%" stopColor="#DDE9D2" />
          </linearGradient>
          <radialGradient id="map-glow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFFDF8" stopOpacity="0" />
          </radialGradient>
          <pattern id="map-dots" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="1.4" cy="1.4" r="1.1" fill="#173B2C" opacity="0.075" />
          </pattern>
          <filter id="pin-shadow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#173B2C" floodOpacity="0.22" />
          </filter>
        </defs>

        <rect width="800" height="620" fill="url(#map-bg)" />
        <rect width="800" height="620" fill="url(#map-dots)" />
        <rect width="800" height="620" fill="url(#map-glow)" />

        {/* Paddy fields */}
        <g opacity="0.55">
          <path d="M-20 470h170v180H-20z" fill="#D6E5C9" />
          <path d="M20 470v180M70 470v180M120 470v180" stroke="#B7C9AE" strokeWidth="1.2" />
          <path d="M-20 510h170M-20 550h170M-20 590h170" stroke="#B7C9AE" strokeWidth="1.2" />
        </g>

        {/* Lake / reservoir */}
        <g transform="translate(0 -48)">
          <path
            d="M610 470c48-26 104-20 142 4 26 16 26 58-6 72-46 20-116 18-150-8-22-18-14-52 14-68Z"
            fill="#D3E4E4"
            opacity="0.85"
          />
          <path
            d="M636 492c28-14 62-10 86 4M626 520c34 8 68 6 96-4"
            stroke="#A9C4C4"
            strokeWidth="1.4"
            fill="none"
            opacity="0.8"
          />
        </g>

        {/* Woodland clusters */}
        <g fill="#AFC6A3" opacity="0.75">
          {[
            [84, 210, 12], [112, 198, 8], [102, 230, 9], [132, 218, 6],
            [566, 120, 9], [590, 136, 7], [548, 142, 6], [612, 108, 5],
            [318, 452, 9], [340, 466, 7], [296, 470, 6], [352, 438, 5],
            [708, 388, 8], [728, 404, 6], [690, 410, 5], [744, 366, 5],
            [214, 82, 7], [236, 96, 5],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} />
          ))}
        </g>
        <g fill="#8FAE82" opacity="0.4">
          {[
            [96, 222, 5], [120, 210, 4], [578, 130, 4], [600, 146, 4],
            [326, 460, 4], [346, 472, 3], [716, 398, 4], [736, 378, 3],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} />
          ))}
        </g>

        {/* Contour lines */}
        <g fill="none" stroke="#173B2C" strokeWidth="1" opacity="0.09">
          <path d="M-40 90C90 20 190 60 250 130s140 70 210 20 120-60 200-10 120 50 200 10" />
          <path d="M-40 130C90 60 180 100 240 170s150 70 220 20 130-50 210 0 120 40 180 0" />
          <path d="M-40 330c110-40 180 10 250 50s150 20 210-30 150-40 230 20" />
          <path d="M-40 370c110-40 180 10 250 50s150 20 210-30 150-40 230 20" />
          <path d="M-60 540c120-30 210 30 300 20s170-60 250-40 160 60 330 20" />
        </g>

        {/* Minor lanes */}
        <g fill="none" strokeLinecap="round">
          <path d="M436 372c-58-20-92-60-142-86-34-18-70-22-110-14" stroke="#FFFDF8" strokeWidth="10" />
          <path d="M436 372c-58-20-92-60-142-86-34-18-70-22-110-14" stroke="#D9D2BE" strokeWidth="12" opacity="0.35" />
          <path d="M436 372c20 34 40 70 46 108 6 38 34 72 66 96" stroke="#FFFDF8" strokeWidth="8" />
          <path d="M656 220c-46 28-76 70-104 104-26 32-62 44-116 48" stroke="#FFFDF8" strokeWidth="8" />
          <path d="M652 316c-48-2-88-16-124-44-38-30-64-42-92-28" stroke="#FFFDF8" strokeWidth="7" />
        </g>

        {/* Main A9 road */}
        <g fill="none" strokeLinecap="round">
          <path d="M586-40c-24 96-40 180-54 264-14 86-22 190-18 296 2 46 14 84 36 120" stroke="#F9F7F1" strokeWidth="30" />
          <path d="M586-40c-24 96-40 180-54 264-14 86-22 190-18 296 2 46 14 84 36 120" stroke="#C9C1AA" strokeWidth="34" opacity="0.32" />
          <path d="M586-40c-24 96-40 180-54 264-14 86-22 190-18 296 2 46 14 84 36 120" stroke="#FFFDF8" strokeWidth="27" />
          <path d="M586-40c-24 96-40 180-54 264-14 86-22 190-18 296 2 46 14 84 36 120" stroke="#C4A46A" strokeWidth="1.5" strokeDasharray="8 12" opacity="0.55" />
        </g>

        {/* A9 badge */}
        <g transform="translate(528 214) rotate(-14)">
          <rect x="-24" y="-13" width="48" height="26" rx="7" fill="#173B2C" />
          <text x="0" y="4" textAnchor="middle" fill="#F9F7F1" fontSize="11" fontWeight="700" letterSpacing="1">
            A9
          </text>
        </g>

        {/* Direction arrows */}
        <g stroke="#6B8663" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
          <path d="M662 240l40-40M702 200l-3 17 17-3" />
          <path d="M654 426l52 12M706 438l-13 10 2-16" />
        </g>

        {/* Landmark markers */}
        {[
          { x: 196, y: 292, label: "DAMBULLA TOWN", detail: "700 m", anchor: "start", dx: 16 },
          { x: 330, y: 250, label: "CAVE TEMPLE", detail: "2.4 km", anchor: "start", dx: 16 },
        ].map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="7" fill="#FFFDF8" stroke="#173B2C" strokeWidth="2" />
            <circle cx={p.x} cy={p.y} r="2.4" fill="#173B2C" />
            <text
              x={p.x + p.dx}
              y={p.y - 2}
              fill="#173B2C"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.7"
              opacity="0.7"
            >
              {p.label}
            </text>
            <text
              x={p.x + p.dx}
              y={p.y + 13}
              fill="#173B2C"
              fontSize="9.5"
              letterSpacing="0.6"
              opacity="0.42"
            >
              {p.detail}
            </text>
          </g>
        ))}

        <g>
          <circle cx="652" cy="316" r="5.5" fill="#FFFDF8" stroke="#6B8663" strokeWidth="1.8" />
          <circle cx="652" cy="316" r="1.8" fill="#6B8663" />
          <text x="668" y="312" fill="#173B2C" fontSize="9.5" fontWeight="700" letterSpacing="1.5" opacity="0.55">
            SIGIRIYA AIRPORT
          </text>
          <text x="668" y="326" fill="#173B2C" fontSize="9" letterSpacing="0.5" opacity="0.38">
            15 km
          </text>
        </g>

        <g>
          <circle cx="654" cy="426" r="5.5" fill="#FFFDF8" stroke="#6B8663" strokeWidth="1.8" />
          <circle cx="654" cy="426" r="1.8" fill="#6B8663" />
          <text x="670" y="430" fill="#173B2C" fontSize="9.5" fontWeight="700" letterSpacing="1.4" opacity="0.55">
            MINNERIYA
          </text>
          <text x="670" y="444" fill="#173B2C" fontSize="9" letterSpacing="0.5" opacity="0.38">
            18 km
          </text>
        </g>

        <g>
          <text x="640" y="198" textAnchor="end" fill="#173B2C" fontSize="10" fontWeight="700" letterSpacing="1.8" opacity="0.55">
            SIGIRIYA
          </text>
          <text x="640" y="212" textAnchor="end" fill="#173B2C" fontSize="9" letterSpacing="0.5" opacity="0.38">
            17 km
          </text>
        </g>

        {/* The resort marker */}
        <g filter="url(#pin-shadow)">
          <circle cx="436" cy="372" r="38" fill="#173B2C" opacity="0.06" />
          <circle cx="436" cy="372" r="25" fill="#173B2C" opacity="0.1" />
          <circle cx="436" cy="372" r="14" fill="#173B2C" stroke="#FFFDF8" strokeWidth="3" />
          <path
            d="M436 362c-6 0-9 4-9 8 0 5 5 8 9 12 4-4 9-7 9-12 0-4-3-8-9-8Zm-3 8c1-3 3-4 6-4-1 2-2 4-4 5-1 1-2 1-2-1Z"
            fill="#EAF2E3"
          />
        </g>
        <g>
          <rect x="394" y="400" width="126" height="43" rx="10" fill="#FFFDF8" opacity="0.96" />
          <text x="457" y="417" textAnchor="middle" fill="#173B2C" fontSize="9.5" fontWeight="800" letterSpacing="1.5">
            THE NATURE RESORT
          </text>
          <text x="457" y="431" textAnchor="middle" fill="#173B2C" fontSize="8.5" letterSpacing="0.8" opacity="0.5">
            ALUTHWATHTHA · DAMBULLA
          </text>
        </g>

        {/* Compass */}
        <g transform="translate(736 174)" opacity="0.55">
          <circle r="19" fill="#FFFDF8" opacity="0.7" />
          <circle r="19" fill="none" stroke="#173B2C" strokeWidth="0.8" opacity="0.3" />
          <path d="M0-13L4 3 0 0-4 3Z" fill="#173B2C" />
          <text y="-23" textAnchor="middle" fill="#173B2C" fontSize="9" fontWeight="700" letterSpacing="1.5">
            N
          </text>
        </g>

        {/* Scale */}
        <g transform="translate(38 446)" opacity="0.5">
          <path d="M0 0h72" stroke="#173B2C" strokeWidth="1.4" />
          <path d="M0-3v6M72-3v6M36-2v4" stroke="#173B2C" strokeWidth="1.2" />
          <text x="0" y="17" fill="#173B2C" fontSize="8" letterSpacing="0.8">
            0
          </text>
          <text x="72" y="17" textAnchor="end" fill="#173B2C" fontSize="8" letterSpacing="0.8">
            2 km
          </text>
        </g>
        <text x="400" y="470" textAnchor="middle" fill="#173B2C" fontSize="8" letterSpacing="1.6" opacity="0.3">
          ILLUSTRATED MAP · NOT TO SCALE
        </text>
      </svg>
    </div>
  );
}
