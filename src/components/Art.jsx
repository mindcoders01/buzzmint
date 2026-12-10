/**
 * Dummy illustrations (SVG, local). Asli photos/videos aane par inhe <img> ya <video> se replace kar do.
 * Colors BuzzMint palette ke hain.
 */
const INK = '#2A1458';

/** Flat creator avatar. style: short | long | bun | curly */
export function Avatar({ bg = '#FFC2D4', skin = '#F2C4A0', hair = '#2A1458', shirt = '#7C3AED', style = 'short', round = false, ...rest }) {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="Creator illustration" {...rest}>
      <defs><clipPath id="av-round"><circle cx="50" cy="50" r="50" /></clipPath></defs>
      <g clipPath={round ? 'url(#av-round)' : undefined}>
      <rect width="100" height="100" fill={bg} />
      {style === 'long' && <path d="M25 54 Q22 18 50 16 Q78 18 75 54 L76 84 L24 84Z" fill={hair} />}
      {style === 'bun' && <circle cx="50" cy="17" r="10" fill={hair} />}
      <path d="M10 100 Q13 74 50 72 Q87 74 90 100Z" fill={shirt} />
      <rect x="44" y="60" width="12" height="14" rx="5" fill={skin} />
      {style === 'curly' && [[32, 36], [40, 28], [50, 25], [60, 28], [68, 36], [30, 46], [70, 46]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill={hair} />)}
      <ellipse cx="50" cy="46" rx="19" ry="21" fill={skin} />
      {style !== 'curly' && <path d="M30 45 Q29 21 50 21 Q71 21 70 45 Q62 33 50 33 Q38 33 30 45Z" fill={hair} />}
      <circle cx="43" cy="48" r="1.9" fill={INK} />
      <circle cx="57" cy="48" r="1.9" fill={INK} />
      <path d="M44 56 Q50 61 56 56" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="37" cy="54" r="3" fill="#FF8FAB" opacity=".55" />
      <circle cx="63" cy="54" r="3" fill="#FF8FAB" opacity=".55" />
      </g>
    </svg>
  );
}

export const AVATARS = [
  { bg: '#FFC2D4', skin: '#F2C4A0', hair: '#2A1458', shirt: '#7C3AED', style: 'long' },
  { bg: '#B8F2E6', skin: '#C98E64', hair: '#1B1030', shirt: '#FF8FAB', style: 'short' },
  { bg: '#FFE27A', skin: '#E8B48E', hair: '#5B3A1E', shirt: '#2A1458', style: 'bun' },
  { bg: '#CFE3FF', skin: '#8D5A3B', hair: '#140B24', shirt: '#12423A', style: 'curly' },
  { bg: '#E1CFFF', skin: '#F2C4A0', hair: '#8A3B1E', shirt: '#FF5C8A', style: 'long' },
  { bg: '#FFC2D4', skin: '#D9A07A', hair: '#2A1458', shirt: '#B8F2E6', style: 'short' },
];

/* ---------- Hero: reels screen (274 x 524) ---------- */
export function ReelScreen({ overlay = false, ...props }) {
  /* overlay=true: sirf icons/text (video ke upar). overlay=false: poori dummy screen (video na ho to). */
  const text = overlay ? '#fff' : INK;
  return (
    <svg viewBox="0 0 274 524" preserveAspectRatio="xMidYMid slice" role={overlay ? 'presentation' : 'img'} aria-label="Creator reel preview" {...props}>
      {overlay ? (
        <>
          <defs>
            <linearGradient id="reel-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".45" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient>
            <linearGradient id="reel-bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".6" /></linearGradient>
          </defs>
          <rect width="274" height="90" fill="url(#reel-top)" />
          <rect y="380" width="274" height="144" fill="url(#reel-bot)" />
        </>
      ) : (
        <>
          <rect width="274" height="524" fill="#FFE9F1" />
          <circle cx="40" cy="120" r="90" fill="#FFC2D4" />
          <circle cx="250" cy="330" r="110" fill="#E1CFFF" />
          <circle cx="137" cy="158" r="82" fill="none" stroke="#7C3AED" strokeWidth="5" strokeDasharray="14 8" />
          <Avatar x="73" y="94" width="128" height="128" style="long" bg="#FFC2D4" round />
        </>
      )}
      <text x="20" y="46" fontFamily="Fredoka, sans-serif" fontWeight="600" fontSize="20" fill={text}>Reels</text>
      <rect x="226" y="30" width="26" height="20" rx="6" fill="none" stroke={text} strokeWidth="2.5" />
      {/* side actions */}
      {[[246, 290, '12K'], [246, 352, '860'], [246, 414, '2.1K']].map(([x, y, t], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="17" fill="#fff" />
          {i === 0 && <path d={`M${x} ${y + 7} l-8 -8 a5 5 0 0 1 8 -7 a5 5 0 0 1 8 7z`} fill="#FF5C8A" />}
          {i === 1 && <path d={`M${x - 8} ${y - 6} h16 v10 h-8 l-5 5 v-5 h-3z`} fill={INK} />}
          {i === 2 && <path d={`M${x - 8} ${y + 2} l16 -8 l-5 16 l-3 -6z`} fill={INK} />}
          <text x={x} y={y + 31} textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="10" fill={text}>{t}</text>
        </g>
      ))}
      {/* caption */}
      <circle cx="34" cy="442" r="14" fill="#B8F2E6" />
      <text x="56" y="447" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="13" fill={text}>@buzzmint.creator</text>
      <rect x="20" y="464" width="170" height="9" rx="4.5" fill={text} opacity={overlay ? '.85' : '.75'} />
      <rect x="20" y="482" width="120" height="9" rx="4.5" fill={text} opacity={overlay ? '.55' : '.4'} />
      <rect x="20" y="508" width="234" height="4" rx="2" fill={overlay ? '#fff' : '#fff'} opacity={overlay ? '.4' : '1'} />
      <rect x="20" y="508" width="96" height="4" rx="2" fill="#7C3AED" />
    </svg>
  );
}

/* ---------- AI Video tiles (200 x 250) ---------- */
export function ProductScene(props) {
  return (
    <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Product video preview" {...props}>
      <rect width="200" height="250" fill="#B8F2E6" />
      <circle cx="100" cy="120" r="78" fill="#D8FAF2" />
      <ellipse cx="100" cy="212" rx="70" ry="12" fill="#12423A" opacity=".15" />
      <rect x="78" y="90" width="44" height="116" rx="14" fill="#7C3AED" />
      <rect x="88" y="68" width="24" height="26" rx="6" fill={INK} />
      <rect x="84" y="118" width="32" height="40" rx="8" fill="#fff" />
      <path d="M100 126 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#FF8FAB" />
      <rect x="130" y="150" width="40" height="56" rx="12" fill="#FFE27A" />
      <rect x="134" y="140" width="32" height="14" rx="5" fill={INK} />
      <rect x="22" y="168" width="38" height="38" rx="19" fill="#FF8FAB" />
      <path d="M150 52 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#fff" />
      <path d="M42 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fff" />
      <rect x="14" y="14" width="46" height="22" rx="11" fill={INK} />
      <text x="37" y="29" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="11" fill="#FFE27A">NEW</text>
    </svg>
  );
}

export function PortraitScene(props) {
  return (
    <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Hyper-realistic video preview" {...props}>
      <rect width="200" height="250" fill="#FFC2D4" />
      <circle cx="100" cy="94" r="80" fill="#FFE9F1" />
      <circle cx="100" cy="94" r="80" fill="none" stroke="#fff" strokeWidth="8" />
      <Avatar x="34" y="28" width="132" height="132" style="curly" bg="#FFC2D4" skin="#C98E64" hair="#1B1030" shirt="#7C3AED" round />
      <rect x="20" y="196" width="104" height="10" rx="5" fill={INK} opacity=".75" />
      <rect x="20" y="214" width="70" height="10" rx="5" fill={INK} opacity=".35" />
      <circle cx="170" cy="40" r="16" fill="#fff" />
      <path d="M170 48 l-8 -8 a5 5 0 0 1 8 -7 a5 5 0 0 1 8 7z" fill="#FF5C8A" />
    </svg>
  );
}

export function CartoonScene(props) {
  return (
    <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Animated video preview" {...props}>
      <rect width="200" height="250" fill="#CFE3FF" />
      <circle cx="154" cy="56" r="26" fill="#FFE27A" />
      <ellipse cx="52" cy="62" rx="30" ry="12" fill="#fff" />
      <ellipse cx="72" cy="54" rx="20" ry="11" fill="#fff" />
      <path d="M0 200 Q60 160 120 196 T200 188 V250 H0Z" fill="#B8F2E6" />
      <path d="M0 226 Q70 200 130 224 T200 218 V250 H0Z" fill="#7C3AED" opacity=".85" />
      <line x1="100" y1="70" x2="100" y2="96" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="66" r="7" fill="#FF8FAB" />
      <ellipse cx="100" cy="150" rx="52" ry="58" fill="#FF8FAB" />
      <ellipse cx="100" cy="166" rx="34" ry="34" fill="#FFC2D4" />
      <circle cx="80" cy="130" r="14" fill="#fff" /><circle cx="120" cy="130" r="14" fill="#fff" />
      <circle cx="83" cy="132" r="6" fill={INK} /><circle cx="123" cy="132" r="6" fill={INK} />
      <path d="M84 160 Q100 178 116 160" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M44 150 q-14 -8 -10 -24" fill="none" stroke="#FF8FAB" strokeWidth="9" strokeLinecap="round" />
      <path d="M156 150 q14 -8 10 -24" fill="none" stroke="#FF8FAB" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

export function StoryScene(props) {
  return (
    <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Storytelling video preview" {...props}>
      <rect width="200" height="250" fill="#E1CFFF" />
      {[[16, 'sun'], [96, 'hill'], [176, 'night']].map(([y, k], i) => (
        <g key={i}>
          <rect x="22" y={y - 8 + (i === 0 ? 0 : 0)} width="156" height="64" rx="10" fill="#fff" opacity="0" />
        </g>
      ))}
      <rect x="22" y="18" width="156" height="62" rx="10" fill="#FFE27A" />
      <circle cx="140" cy="40" r="14" fill="#fff" />
      <path d="M22 80 V62 Q60 40 100 60 T178 56 V80Z" fill="#B8F2E6" />
      <rect x="22" y="90" width="156" height="62" rx="10" fill="#FFC2D4" />
      <path d="M22 152 V132 L66 104 L100 130 L130 108 L178 138 V152Z" fill="#7C3AED" />
      <circle cx="44" cy="108" r="8" fill="#fff" />
      <rect x="22" y="162" width="156" height="62" rx="10" fill="#2A1458" />
      <circle cx="60" cy="184" r="3" fill="#FFE27A" /><circle cx="110" cy="176" r="2.5" fill="#fff" /><circle cx="150" cy="190" r="3" fill="#fff" />
      <path d="M22 224 V206 Q70 186 110 206 T178 200 V224Z" fill="#12423A" />
      <rect x="22" y="232" width="90" height="8" rx="4" fill={INK} opacity=".6" />
    </svg>
  );
}

export const AI_SCENES = [ProductScene, PortraitScene, CartoonScene, StoryScene];