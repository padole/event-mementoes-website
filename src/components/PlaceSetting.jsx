const beads = Array.from({ length: 44 }, (_, i) => {
  const a = (i / 44) * Math.PI * 2;
  return [250 + Math.cos(a) * 205, 250 + Math.sin(a) * 205];
});

// Overhead place setting. Cloth and napkin colours come from CSS variables,
// so they fade when the occasion changes.
export default function PlaceSetting({ card }) {
  return (
    <svg className="place-setting" viewBox="0 0 500 500" aria-hidden="true">
      <defs>
        <radialGradient id="gold" cx="35%" cy="28%" r="85%">
          <stop offset="0" stopColor="#f7dc8b" />
          <stop offset=".5" stopColor="#d2a03a" />
          <stop offset="1" stopColor="#8e6114" />
        </radialGradient>
        <linearGradient id="ring" x1="0" x2="1">
          <stop offset="0" stopColor="#a87519" />
          <stop offset=".45" stopColor="#f6da85" />
          <stop offset="1" stopColor="#a06d14" />
        </linearGradient>
        <radialGradient id="china" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#e6e3ec" />
        </radialGradient>
      </defs>
      <ellipse cx="258" cy="266" rx="222" ry="220" fill="#000" opacity=".25" />
      {beads.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="16" fill="url(#gold)" />
      ))}
      <circle cx="250" cy="250" r="204" fill="url(#gold)" />
      <circle cx="250" cy="250" r="186" fill="none" stroke="#8e6114" strokeOpacity=".45" strokeWidth="2" />
      <circle cx="254" cy="256" r="164" fill="#000" opacity=".22" />
      <circle cx="250" cy="250" r="162" fill="url(#china)" />
      <circle cx="250" cy="250" r="153" fill="none" stroke="#cf9d38" strokeWidth="5" />
      <circle cx="250" cy="250" r="112" fill="none" stroke="#d5d1de" strokeWidth="2" />

      <g key={card.join()} className="menu-card" transform="rotate(-7 200 240)">
        <rect x="140" y="160" width="112" height="164" rx="3" fill="#000" opacity=".16" />
        <rect x="136" y="155" width="112" height="164" rx="3" fill="#fff" />
        <rect x="143" y="162" width="98" height="150" fill="none" stroke="#cf9d38" strokeWidth="1.5" />
        <text x="192" y="232" textAnchor="middle">{card[0]}</text>
        <text x="192" y="259" textAnchor="middle">{card[1]}</text>
      </g>

      <g transform="rotate(9 318 250)">
        <path d="M284 92C306 104 334 82 358 96 350 150 340 196 338 236H300C298 190 292 140 284 92Z" className="napkin" />
        <path d="M300 264H338C342 312 352 360 366 408 340 398 304 418 276 404 290 360 298 310 300 264Z" className="napkin" />
        <path d="M312 100C314 150 314 190 312 234M334 98C330 150 326 190 326 234M312 266C312 320 306 360 300 404M326 266C328 320 334 360 342 402" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="3" />
        <rect x="290" y="224" width="58" height="52" rx="5" fill="url(#ring)" />
        <path d="M296 268H318V234H300V256H310V245M322 268H344V234H326V256H336V245" fill="none" stroke="#6b4608" strokeWidth="3.4" />
      </g>
    </svg>
  );
}
