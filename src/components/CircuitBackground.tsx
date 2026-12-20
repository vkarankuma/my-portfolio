/**
 * Fixed PCB circuit-board SVG background layer with clearly visible (yet calm)
 * orthogonal traces extending slightly inward so they stay visible even on
 * narrower/split-screen viewports. Pure CSS + SVG animations; respects
 * prefers-reduced-motion automatically.
 */
interface CircuitTrace {
  id: string;
  d: string;
  stroke: string;
  pulse?: {
    color: string;
    duration: string;
    delay: string;
    width?: number;
  };
}

interface CircuitNode {
  cx: number;
  cy: number;
  r: number;
  color: string;
  ring?: boolean;
  pulse?: {
    duration: string;
    delay: string;
  };
}

const CIRCUIT_TRACES: CircuitTrace[] = [
  // Top-left cluster (reaches inward to x=430 for narrow/split viewports)
  {
    id: 'tl-main',
    d: 'M 0 112 H 154 L 204 162 H 312 L 368 218 V 302',
    stroke: 'rgba(34, 211, 238, 0.2)',
    pulse: {
      color: 'rgba(34, 211, 238, 0.96)',
      duration: '5.6s',
      delay: '0s',
      width: 2.8,
    },
  },
  {
    id: 'tl-inward',
    d: 'M 190 0 V 58 L 236 104 H 386 L 424 142',
    stroke: 'rgba(96, 165, 250, 0.17)',
    pulse: {
      color: 'rgba(96, 165, 250, 0.9)',
      duration: '6.8s',
      delay: '2.1s',
      width: 2.5,
    },
  },
  {
    id: 'tl-branch',
    d: 'M 0 148 H 124 L 166 190 V 288 L 214 336 H 294',
    stroke: 'rgba(96, 165, 250, 0.16)',
  },

  // Mid-left trace
  {
    id: 'ml-trace',
    d: 'M 0 448 H 146 L 194 496 H 292 L 332 536',
    stroke: 'rgba(34, 211, 238, 0.17)',
  },

  // Bottom-left cluster (reaches inward to x=408)
  {
    id: 'bl-main',
    d: 'M 0 744 H 142 L 196 690 H 318 L 366 642 V 568',
    stroke: 'rgba(96, 165, 250, 0.19)',
    pulse: {
      color: 'rgba(56, 189, 248, 0.95)',
      duration: '6.4s',
      delay: '1.2s',
      width: 2.8,
    },
  },
  {
    id: 'bl-low',
    d: 'M 178 900 V 836 L 232 782 H 362 L 408 736',
    stroke: 'rgba(34, 211, 238, 0.16)',
  },

  // Top-right cluster (reaches inward to x=1016)
  {
    id: 'tr-main',
    d: 'M 1440 124 H 1278 L 1226 176 H 1114 L 1058 232 V 312',
    stroke: 'rgba(34, 211, 238, 0.2)',
    pulse: {
      color: 'rgba(34, 211, 238, 0.98)',
      duration: '5.2s',
      delay: '0.8s',
      width: 2.8,
    },
  },
  {
    id: 'tr-inward',
    d: 'M 1246 0 V 52 L 1196 102 H 1054 L 1016 140',
    stroke: 'rgba(96, 165, 250, 0.17)',
  },
  {
    id: 'tr-branch',
    d: 'M 1440 162 H 1304 L 1258 208 V 302 L 1206 354 H 1134',
    stroke: 'rgba(96, 165, 250, 0.16)',
  },

  // Mid-right cluster
  {
    id: 'mr-main',
    d: 'M 1440 462 H 1286 L 1236 512 H 1138 L 1094 556',
    stroke: 'rgba(34, 211, 238, 0.18)',
    pulse: {
      color: 'rgba(96, 165, 250, 0.92)',
      duration: '7.4s',
      delay: '3.2s',
      width: 2.6,
    },
  },

  // Bottom-right cluster (reaches inward to x=1022)
  {
    id: 'br-main',
    d: 'M 1440 752 H 1282 L 1230 700 H 1112 L 1064 652',
    stroke: 'rgba(96, 165, 250, 0.2)',
    pulse: {
      color: 'rgba(34, 211, 238, 0.96)',
      duration: '4.8s',
      delay: '2.5s',
      width: 3,
    },
  },
  {
    id: 'br-low',
    d: 'M 1248 900 V 832 L 1198 782 H 1064 L 1022 740',
    stroke: 'rgba(34, 211, 238, 0.16)',
  },

  // Subtle horizontal edge bridges near top/bottom for extra depth
  {
    id: 'top-bridge',
    d: 'M 476 72 H 604 L 626 94',
    stroke: 'rgba(34, 211, 238, 0.14)',
  },
  {
    id: 'bottom-bridge',
    d: 'M 812 818 L 834 840 H 966',
    stroke: 'rgba(96, 165, 250, 0.14)',
  },
];

const CIRCUIT_NODES: CircuitNode[] = [
  // Left nodes
  { cx: 368, cy: 302, r: 3.4, color: '#22D3EE', ring: true, pulse: { duration: '4.4s', delay: '0.2s' } },
  { cx: 424, cy: 142, r: 2.8, color: '#60A5FA', ring: true, pulse: { duration: '5.2s', delay: '1.8s' } },
  { cx: 294, cy: 336, r: 2.4, color: '#60A5FA' },
  { cx: 332, cy: 536, r: 2.8, color: '#22D3EE', ring: true },
  { cx: 366, cy: 568, r: 3.2, color: '#38BDF8', ring: true, pulse: { duration: '4.9s', delay: '1.1s' } },
  { cx: 408, cy: 736, r: 2.5, color: '#22D3EE' },
  { cx: 312, cy: 162, r: 2.2, color: '#22D3EE' },
  { cx: 318, cy: 690, r: 2.2, color: '#60A5FA' },

  // Right nodes
  { cx: 1058, cy: 312, r: 3.4, color: '#22D3EE', ring: true, pulse: { duration: '4.6s', delay: '0.9s' } },
  { cx: 1016, cy: 140, r: 2.8, color: '#60A5FA', ring: true },
  { cx: 1134, cy: 354, r: 2.4, color: '#60A5FA' },
  { cx: 1094, cy: 556, r: 2.8, color: '#22D3EE', ring: true, pulse: { duration: '5.6s', delay: '2.4s' } },
  { cx: 1064, cy: 652, r: 3.2, color: '#22D3EE', ring: true, pulse: { duration: '4.2s', delay: '1.6s' } },
  { cx: 1022, cy: 740, r: 2.5, color: '#22D3EE' },
  { cx: 1114, cy: 176, r: 2.2, color: '#22D3EE' },
  { cx: 1112, cy: 700, r: 2.2, color: '#60A5FA' },

  // Bridge terminators
  { cx: 476, cy: 72, r: 2.2, color: '#22D3EE' },
  { cx: 626, cy: 94, r: 2.2, color: '#22D3EE' },
  { cx: 812, cy: 818, r: 2.2, color: '#60A5FA' },
  { cx: 966, cy: 840, r: 2.2, color: '#60A5FA' },
];

export function CircuitBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle micro dot-grid fading softly near edges */}
      <div className="bg-micro-dots absolute inset-0" />

      {/* Clearly visible etched PCB traces & glowing animated signal pulses */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="circuit-pulse-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="circuit-node-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Base etched circuit paths */}
        <g strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
          {CIRCUIT_TRACES.map((trace) => (
            <path key={trace.id} d={trace.d} stroke={trace.stroke} />
          ))}
        </g>

        {/* Brighter, thicker glowing signal pulses */}
        <g strokeLinecap="round" strokeLinejoin="round" filter="url(#circuit-pulse-blur)">
          {CIRCUIT_TRACES.map((trace) =>
            trace.pulse ? (
              <path
                key={`${trace.id}-pulse`}
                d={trace.d}
                pathLength={100}
                stroke={trace.pulse.color}
                strokeWidth={trace.pulse.width ?? 2.8}
                className="circuit-pulse"
                style={{
                  animationDuration: trace.pulse.duration,
                  animationDelay: trace.pulse.delay,
                }}
              />
            ) : null
          )}
        </g>

        {/* Visible junction pads and softly pulsing nodes */}
        <g filter="url(#circuit-node-glow)">
          {CIRCUIT_NODES.map((node) => (
            <g key={`${node.cx}-${node.cy}`}>
              {node.ring && (
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r + 3.2}
                  fill="#080B12"
                  stroke={node.color}
                  strokeWidth="1.15"
                  strokeOpacity={node.pulse ? 0.45 : 0.3}
                  className={node.pulse ? 'circuit-node-pulse' : undefined}
                  style={
                    node.pulse
                      ? {
                          animationDuration: node.pulse.duration,
                          animationDelay: node.pulse.delay,
                        }
                      : undefined
                  }
                />
              )}
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill={node.color}
                fillOpacity={node.pulse ? 0.72 : 0.35}
                className={node.pulse ? 'circuit-node-pulse' : undefined}
                style={
                  node.pulse
                    ? {
                        animationDuration: node.pulse.duration,
                        animationDelay: node.pulse.delay,
                      }
                    : undefined
                }
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
