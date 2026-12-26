import { motion } from 'framer-motion';

interface NodePoint {
  id: string;
  x: number;
  y: number;
  layer: number;
  accent: 'blue' | 'purple' | 'slate';
}

const NODES: NodePoint[] = [
  // Layer 0 (Input)
  { id: 'i1', x: 64, y: 88, layer: 0, accent: 'blue' },
  { id: 'i2', x: 64, y: 170, layer: 0, accent: 'blue' },
  { id: 'i3', x: 64, y: 252, layer: 0, accent: 'blue' },
  // Layer 1 (Hidden 1)
  { id: 'h1', x: 176, y: 64, layer: 1, accent: 'purple' },
  { id: 'h2', x: 176, y: 135, layer: 1, accent: 'blue' },
  { id: 'h3', x: 176, y: 206, layer: 1, accent: 'purple' },
  { id: 'h4', x: 176, y: 277, layer: 1, accent: 'blue' },
  // Layer 2 (Hidden 2)
  { id: 'm1', x: 292, y: 96, layer: 2, accent: 'blue' },
  { id: 'm2', x: 292, y: 170, layer: 2, accent: 'purple' },
  { id: 'm3', x: 292, y: 244, layer: 2, accent: 'blue' },
  // Layer 3 (Output)
  { id: 'o1', x: 396, y: 128, layer: 3, accent: 'purple' },
  { id: 'o2', x: 396, y: 212, layer: 3, accent: 'blue' },
];

const EDGES: Array<[string, string]> = [
  ['i1', 'h1'], ['i1', 'h2'], ['i1', 'h3'],
  ['i2', 'h1'], ['i2', 'h2'], ['i2', 'h3'], ['i2', 'h4'],
  ['i3', 'h2'], ['i3', 'h3'], ['i3', 'h4'],
  ['h1', 'm1'], ['h1', 'm2'],
  ['h2', 'm1'], ['h2', 'm2'], ['h2', 'm3'],
  ['h3', 'm1'], ['h3', 'm2'], ['h3', 'm3'],
  ['h4', 'm2'], ['h4', 'm3'],
  ['m1', 'o1'], ['m1', 'o2'],
  ['m2', 'o1'], ['m2', 'o2'],
  ['m3', 'o1'], ['m3', 'o2'],
];

const HIGHLIGHT_PATHS: Array<[string, string]> = [
  ['i2', 'h2'],
  ['h2', 'm2'],
  ['m2', 'o1'],
  ['i1', 'h1'],
  ['h1', 'm1'],
  ['m1', 'o2'],
];

export function NeuralVisual() {
  const nodeMap = new Map(NODES.map((n) => [n.id, n]));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: 'easeOut', delay: 0.15 }}
      className="relative mx-auto w-full max-w-md lg:max-w-lg"
      aria-hidden="true"
    >
      {/* Subtle ambient aura */}
      <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-tr from-blue-600/15 via-indigo-500/10 to-purple-500/15 blur-2xl" />

      <div className="glass-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
        {/* Top architectural header */}
        <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            <span className="font-mono text-xs text-slate-300">
              computational_graph.ai
            </span>
          </div>
          <span className="rounded-md border border-purple-400/20 bg-purple-500/10 px-2 py-0.5 font-mono text-[11px] text-purple-300">
            AI · ML Architecture
          </span>
        </div>

        {/* SVG Neural Architecture */}
        <svg
          viewBox="0 0 460 336"
          className="h-auto w-full"
          role="img"
          aria-label="Abstract neural network structure"
        >
          <defs>
            <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="activeEdgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.75" />
            </linearGradient>
          </defs>

          {/* Subtle layer guide columns */}
          {[64, 176, 292, 396].map((x) => (
            <line
              key={x}
              x1={x}
              y1={28}
              x2={x}
              y2={308}
              stroke="rgba(148, 163, 184, 0.08)"
              strokeDasharray="4 4"
            />
          ))}

          {/* Base connections */}
          {EDGES.map(([fromId, toId]) => {
            const from = nodeMap.get(fromId);
            const to = nodeMap.get(toId);
            if (!from || !to) return null;
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="url(#edgeGrad)"
                strokeWidth="1.25"
              />
            );
          })}

          {/* Animated active signal pathways */}
          {HIGHLIGHT_PATHS.map(([fromId, toId], idx) => {
            const from = nodeMap.get(fromId);
            const to = nodeMap.get(toId);
            if (!from || !to) return null;
            return (
              <motion.line
                key={`pulse-${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="url(#activeEdgeGrad)"
                strokeWidth="1.75"
                strokeDasharray="6 14"
                initial={{ strokeDashoffset: 40, opacity: 0.35 }}
                animate={{ strokeDashoffset: 0, opacity: [0.35, 0.85, 0.35] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: idx * 0.45,
                }}
              />
            );
          })}

          {/* Nodes */}
          {NODES.map((node, idx) => {
            const strokeColor = node.accent === 'purple' ? '#A78BFA' : '#60A5FA';
            const fillColor = node.accent === 'purple' ? '#1E1B4B' : '#0F172A';
            return (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={14}
                  fill={strokeColor}
                  initial={{ opacity: 0.08 }}
                  animate={{ opacity: [0.06, 0.16, 0.06] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.25,
                  }}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={7.5}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth="2"
                />
                <circle cx={node.x} cy={node.y} r={2.5} fill={strokeColor} />
              </g>
            );
          })}

          {/* Layer captions */}
          <text x="64" y="324" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace">
            Data Input
          </text>
          <text x="176" y="324" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace">
            Feature Map
          </text>
          <text x="292" y="324" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace">
            Inference
          </text>
          <text x="396" y="324" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace">
            Output
          </text>
        </svg>

        {/* Subtle computational domain labels */}
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-3 text-center">
          <div className="rounded-lg bg-slate-900/60 px-2 py-2">
            <p className="text-[11px] font-medium text-blue-300">Data Workflows</p>
            <p className="mt-0.5 text-[10px] text-slate-400">Python · Pandas</p>
          </div>
          <div className="rounded-lg bg-slate-900/60 px-2 py-2">
            <p className="text-[11px] font-medium text-purple-300">Applied AI</p>
            <p className="mt-0.5 text-[10px] text-slate-400">ML · GenAI</p>
          </div>
          <div className="rounded-lg bg-slate-900/60 px-2 py-2">
            <p className="text-[11px] font-medium text-sky-300">Engineering</p>
            <p className="mt-0.5 text-[10px] text-slate-400">REST · PWA</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
