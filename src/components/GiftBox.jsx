// Cutie cadou desenată în SVG. Stări: goală (punctată), plină, sigilată (cu sigiliu de ceară).
export default function GiftBox({ color = '#c0392b', state = 'empty', open = false, size = 96 }) {
  const filled = state !== 'empty';
  const sealed = state === 'sealed';
  return (
    <svg
      className={`giftbox ${open ? 'is-open' : ''} ${sealed ? 'is-sealed' : ''}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      {/* corp */}
      <rect
        x="20" y="50" width="80" height="58" rx="6"
        fill={filled ? 'var(--box-fill)' : 'transparent'}
        stroke="var(--gold)" strokeWidth="2.5"
        strokeDasharray={filled ? '0' : '6 5'}
      />
      {filled && <rect x="54" y="50" width="12" height="58" fill={color} />}
      {/* capac */}
      <g className="giftbox-lid">
        <rect
          x="14" y="36" width="92" height="16" rx="4"
          fill={filled ? 'var(--box-lid)' : 'transparent'}
          stroke="var(--gold)" strokeWidth="2.5"
          strokeDasharray={filled ? '0' : '6 5'}
        />
        {filled && <rect x="54" y="36" width="12" height="16" fill={color} />}
        {filled && (
          <g fill={color}>
            <path d="M60 36 C 44 14, 26 22, 40 34 Z" />
            <path d="M60 36 C 76 14, 94 22, 80 34 Z" />
            <circle cx="60" cy="34" r="5" />
          </g>
        )}
      </g>
      {sealed && (
        <g className="wax-seal">
          <circle cx="60" cy="80" r="15" fill="#8e1b1b" stroke="#5e0f0f" strokeWidth="2" />
          <text x="60" y="86" textAnchor="middle" fontSize="16" fill="#f3d27a" fontFamily="Fraunces, Georgia, serif" fontWeight="700">M</text>
        </g>
      )}
    </svg>
  );
}
