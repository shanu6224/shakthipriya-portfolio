import {
  Activity,
  Compass,
  Droplets,
  Flame,
  Globe2,
  ShieldCheck,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

const THEME_CONFIG: Record<
  ProjectItem['visualTheme'],
  {
    gradient: string;
    accentColor: string;
    badgeText: string;
    Icon: typeof Globe2;
  }
> = {
  environment: {
    gradient: 'from-sky-950/90 via-[#0F1E3D] to-indigo-950/90',
    accentColor: 'text-sky-300',
    badgeText: 'Geospatial · Environmental AI',
    Icon: Globe2,
  },
  verification: {
    gradient: 'from-indigo-950/90 via-[#121B3A] to-purple-950/85',
    accentColor: 'text-purple-300',
    badgeText: 'Verification · Integrity',
    Icon: ShieldCheck,
  },
  automotive: {
    gradient: 'from-slate-900 via-[#111B38] to-blue-950/90',
    accentColor: 'text-blue-300',
    badgeText: 'IoT · Safety Telemetry',
    Icon: Activity,
  },
  water: {
    gradient: 'from-cyan-950/80 via-[#0F1D3A] to-slate-900',
    accentColor: 'text-cyan-300',
    badgeText: 'Full-Stack · Automation',
    Icon: Droplets,
  },
  career: {
    gradient: 'from-violet-950/85 via-[#131A38] to-blue-950/85',
    accentColor: 'text-violet-300',
    badgeText: 'Career Intelligence',
    Icon: Compass,
  },
  fire: {
    gradient: 'from-slate-900 via-[#161B36] to-indigo-950/85',
    accentColor: 'text-indigo-300',
    badgeText: 'Fire Risk · Early Warning',
    Icon: Flame,
  },
};

export function ProjectVisual({ project, className = 'h-44' }: ProjectVisualProps) {
  if (project.image) {
    const src = project.image.startsWith('http')
      ? project.image
      : `${import.meta.env.BASE_URL}${project.image.replace(/^\//, '')}`;
    return (
      <div className={`relative w-full overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={src}
          alt={`${project.name} preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1124] via-transparent to-transparent opacity-70" />
      </div>
    );
  }

  const theme = THEME_CONFIG[project.visualTheme];
  const Icon = theme.Icon;

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br ${theme.gradient} ${className}`}
      aria-hidden="true"
    >
      {/* Subtle geometric grid lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${project.id}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(148,163,184,0.28)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
      </svg>

      {/* Concentric signal rings */}
      <div className="relative flex flex-col items-center gap-2.5">
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/60 shadow-inner backdrop-blur-sm">
          <Icon className={`h-7 w-7 ${theme.accentColor}`} />
        </div>
        <span className="rounded-full border border-white/10 bg-slate-950/65 px-3 py-0.5 font-mono text-[11px] text-slate-300">
          {theme.badgeText}
        </span>
      </div>

      {/* Bottom fade into card body */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0B1124]/90 to-transparent" />
    </div>
  );
}
