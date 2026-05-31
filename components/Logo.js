export default function Logo({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 58 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Service Led"
    >
      <defs>
        <linearGradient id="sLed" x1="29" y1="0" x2="29" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#00E5FF" />
          <stop offset="50%"  stopColor="#0099FF" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <filter id="sGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Linha 0 — barra do topo: cols 1 2 3 */}
      <rect x="12" y="0"  width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />
      <rect x="24" y="0"  width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />
      <rect x="36" y="0"  width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />

      {/* Linha 1 — esquerda topo: col 0 */}
      <rect x="0"  y="12" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />

      {/* Linha 2 — esquerda topo: col 0 */}
      <rect x="0"  y="24" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />

      {/* Linha 3 — barra do meio: cols 1 2 3 */}
      <rect x="12" y="36" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />
      <rect x="24" y="36" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />
      <rect x="36" y="36" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />

      {/* Linha 4 — direita baixo: col 4 */}
      <rect x="48" y="48" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />

      {/* Linha 5 — direita baixo: col 4 */}
      <rect x="48" y="60" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />

      {/* Linha 6 — barra de baixo: cols 1 2 3 */}
      <rect x="12" y="72" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />
      <rect x="24" y="72" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />
      <rect x="36" y="72" width="10" height="10" rx="2.5" fill="url(#sLed)" filter="url(#sGlow)" />

      {/* Play button — centralizado no S */}
      <circle
        cx="30" cy="41" r="13"
        fill="rgba(0,0,0,0.25)"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
      {/* Triângulo play */}
      <path
        d="M26.5 36.5 L26.5 45.5 L36.5 41 Z"
        fill="rgba(255,255,255,0.75)"
      />
      {/* Estrela pequena dentro do play */}
      <path
        d="M30 38.2 L30.7 40.3 L33 40.3 L31.2 41.6 L31.8 43.7 L30 42.4 L28.2 43.7 L28.8 41.6 L27 40.3 L29.3 40.3 Z"
        fill="rgba(255,255,255,0.9)"
      />
    </svg>
  );
}
