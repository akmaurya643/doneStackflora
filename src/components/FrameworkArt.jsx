export default function FrameworkArt({ step }) {
  const colors = ['#d1ded3', '#c8bbe1', '#cbdfe8', '#e5c4d4', '#d5dbb9'];
  const visual = step.visual;
  return (
    <svg
      viewBox="0 0 600 430"
      className="h-full w-full"
      role="img"
      aria-label={`Original illustration for ${step.title}`}
    >
      <defs>
        <linearGradient id="framework-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f5efef" />
          <stop
            offset=".5"
            stopColor={
              colors[
                step.visual === 'strategy'
                  ? 0
                  : step.visual === 'idea'
                    ? 1
                    : step.visual === 'process'
                      ? 2
                      : step.visual === 'convert'
                        ? 3
                        : 4
              ]
            }
          />
          <stop offset="1" stopColor="#e7edf1" />
        </linearGradient>
        <linearGradient id="framework-metal" x2=".8" y2="1">
          <stop stopColor="#bcb3d9" />
          <stop offset=".35" stopColor="#e7e0f0" />
          <stop offset=".65" stopColor="#adb8c3" />
          <stop offset="1" stopColor="#7b9d9f" />
        </linearGradient>
        <filter id="framework-shadow">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#3d3d54" floodOpacity=".12" />
        </filter>
      </defs>
      <rect width="600" height="430" fill="url(#framework-gradient)" />
      <g opacity=".35" stroke="#fff">
        <path d="M0 107H600M0 214H600M0 321H600M150 0V430M300 0V430M450 0V430" />
      </g>
      <text
        x="30"
        y="38"
        fill="#525460"
        fontSize="9"
        letterSpacing="2"
        fontFamily="Arial,sans-serif"
      >
        THE STACKFLORA FRAMEWORK
      </text>
      <g transform="translate(300 212)" filter="url(#framework-shadow)">
        {visual === 'strategy' && (
          <>
            <circle r="132" fill="none" stroke="#fff" strokeWidth="1.5" />
            <circle r="106" fill="none" stroke="#fff" strokeWidth="1.5" />
            <circle r="77" fill="url(#framework-metal)" />
            <circle r="49" fill="#e9e8e2" />
            <path d="M-15-12H15M-15 0H15M-15 12H6" stroke="#66746c" strokeWidth="2" />
            <circle cx="91" cy="-62" r="12" fill="#e8dfec" />
            <circle cx="-111" cy="36" r="8" fill="#bdcbd1" />
            <text x="-160" y="-110" fill="#66746c" fontSize="9" fontFamily="Arial">
              BUSINESS
            </text>
            <text x="100" y="-90" fill="#66746c" fontSize="9" fontFamily="Arial">
              PEOPLE
            </text>
            <text x="-143" y="139" fill="#66746c" fontSize="9" fontFamily="Arial">
              OPPORTUNITY
            </text>
          </>
        )}
        {visual === 'idea' && (
          <g fill="url(#framework-metal)">
            <ellipse rx="44" ry="129" />
            <ellipse rx="44" ry="129" transform="rotate(60)" />
            <ellipse rx="44" ry="129" transform="rotate(120)" />
            <circle r="33" fill="#e7e0ef" />
            <circle r="8" fill="#7f728f" />
          </g>
        )}
        {visual === 'process' && (
          <>
            {[-1, 0, 1].map((x, i) => (
              <g key={x} transform={`translate(${x * 108} ${i % 2 ? 18 : -18}) rotate(-8)`}>
                <rect
                  x="-64"
                  y="-86"
                  width="128"
                  height="172"
                  rx="16"
                  fill={['#eff0eb', '#c9d9de', '#e0d7ed'][i]}
                />
                <rect x="-39" y="-59" width="78" height="5" rx="2.5" fill="#78888b" opacity=".5" />
                <rect x="-39" y="-46" width="57" height="5" rx="2.5" fill="#78888b" opacity=".25" />
                <circle cy="15" r="25" fill="none" stroke="#7f8c96" strokeWidth="1.5" />
                {i === 0 ? (
                  <path d="M-8 15L-2 21 11 7" stroke="#7f8c96" fill="none" strokeWidth="2" />
                ) : (
                  <path d="M-9 15H9" stroke="#7f8c96" />
                )}
              </g>
            ))}
          </>
        )}
        {visual === 'convert' && (
          <>
            <rect x="-139" y="-105" width="278" height="210" rx="16" fill="#f6f0f2" />
            <rect x="-111" y="-78" width="109" height="10" rx="5" fill="#b8aebc" />
            <rect x="-111" y="-55" width="162" height="7" rx="3.5" fill="#ded4de" />
            <rect x="-111" y="-39" width="130" height="7" rx="3.5" fill="#ded4de" />
            <rect x="-111" y="0" width="222" height="58" rx="10" fill="#e6d7e0" />
            <path d="M-91 28H77" stroke="#bdaac1" strokeWidth="4" />
            <path d="M-91 15H25" stroke="#bdaac1" strokeWidth="4" />
            <rect x="-110" y="73" width="111" height="29" rx="14.5" fill="#8b739c" />
            <path d="M84-116L102-88 84-60 66-88Z" fill="#c1b3d6" />
            <path d="M112 64V106M91 85H133" stroke="#9f88a6" strokeWidth="1.5" />
          </>
        )}
        {visual === 'scale' && (
          <>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${(i - 1) * 77} ${35 - i * 35})`}>
                <rect
                  x="-50"
                  y="-70"
                  width="100"
                  height="140"
                  rx="12"
                  fill={['#b6c5aa', '#cdd6bb', '#e9ead9'][i]}
                />
                <path
                  d="M-24-35H24M-24-22H10M-24 0V35M0-5V35M24-15V35"
                  stroke="#71836d"
                  strokeWidth="3"
                  opacity=".6"
                />
              </g>
            ))}
            <path
              d="M-124-93L-72-121-17-110 29-142 83-120"
              fill="none"
              stroke="#86977b"
              strokeWidth="2"
            />
            <path d="M72-136L83-120 65-116" fill="none" stroke="#86977b" strokeWidth="2" />
          </>
        )}
      </g>
      <text
        x="30"
        y="401"
        fill="#525460"
        fontSize="9"
        letterSpacing="2"
        fontFamily="Arial,sans-serif"
      >
        {step.label}
      </text>
      <text x="540" y="401" fill="#525460" fontSize="10" fontFamily="Arial,sans-serif">
        ↗
      </text>
    </svg>
  );
}
