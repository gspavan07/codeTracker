import { useMemo } from "react";
import {
  Terminal,
  Code2,
  Trophy,
  Star,
  GitCommitHorizontal,
  Flame,
  BarChart2,
  ChevronUp,
} from "lucide-react";

// ─── Heatmap ────────────────────────────────────────────────────────────────
const HEATMAP_SHADES = [
  "bg-gray-100",
  "bg-cyan-100",
  "bg-cyan-200",
  "bg-cyan-400",
  "bg-cyan-600",
];

function ActivityHeatmap() {
  const cells = useMemo(
    () =>
      Array.from({ length: 84 }, (_, i) => ({
        id: i,
        shade:
          HEATMAP_SHADES[Math.floor(Math.random() * HEATMAP_SHADES.length)],
      })),
    [],
  );

  return (
    <div className="border-t border-gray-100 pt-5">
      <div className="flex justify-between items-center mb-3">
        <p className="font-label-mono text-[10px] font-bold uppercase text-gray-500">
          Activity Pulse — Last 6 Months
        </p>
        <span className="font-label-mono text-[10px] text-primary font-bold flex items-center gap-1">
          <Flame size={10} /> 47-day streak
        </span>
      </div>
      <div className="flex flex-wrap gap-[3px]">
        {cells.map((cell) => (
          <div
            key={cell.id}
            className={`w-3 h-3 ${cell.shade} transition-all hover:scale-125`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Platform Row ────────────────────────────────────────────────────────────
const PLATFORMS = [
  {
    label: "GitHub",
    value: "142 repos",
    sub: "4.2k commits",
    color: "text-gray-800",
    barW: "w-[92%]",
    barColor: "bg-gray-800",
  },
  {
    label: "LeetCode",
    value: "840 solved",
    sub: "Top 3.1%",
    color: "text-tertiary-container",
    barW: "w-[88%]",
    barColor: "bg-tertiary-container",
  },
  {
    label: "HackerRank",
    value: "6★",
    sub: "Problem Solving",
    color: "text-emerald-600",
    barW: "w-[82%]",
    barColor: "bg-emerald-600",
  },
  {
    label: "GFG",
    value: "620 score",
    sub: "Institute Rank 1",
    color: "text-green-700",
    barW: "w-[78%]",
    barColor: "bg-green-700",
  },
  {
    label: "CodeChef",
    value: "1847 rating",
    sub: "4★ Div 2",
    color: "text-amber-500",
    barW: "w-[74%]",
    barColor: "bg-amber-400",
  },
];

// ─── Tech Stack Tags ─────────────────────────────────────────────────────────
const STACKS = [
  { label: "Rust", bg: "bg-orange-50 text-orange-700 border-orange-200" },
  { label: "Go", bg: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  { label: "Python", bg: "bg-blue-50 text-blue-700 border-blue-200" },
  { label: "C++", bg: "bg-purple-50 text-purple-700 border-purple-200" },
  { label: "React", bg: "bg-sky-50 text-sky-700 border-sky-200" },
  { label: "Docker", bg: "bg-gray-100 text-gray-600 border-gray-200" },
];

// ─── LeetCode Difficulty Split ────────────────────────────────────────────────
const DIFFICULTIES = [
  {
    label: "Easy",
    count: 312,
    color: "bg-emerald-400",
    textColor: "text-emerald-600",
    pct: "37%",
  },
  {
    label: "Medium",
    count: 396,
    color: "bg-amber-400",
    textColor: "text-amber-600",
    pct: "47%",
  },
  {
    label: "Hard",
    count: 132,
    color: "bg-red-400",
    textColor: "text-red-600",
    pct: "16%",
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function HeroSection() {
  return (
    <section
      id="hero"
      className="max-w-7xl mx-auto min-h-screen px-10 py-20 flex flex-col md:flex-row justify-center items-center gap-12 hero-gradient"
    >
      {/* Left — Copy */}
      <div className="md:w-1/2">
        <div className="inline-block border border-black px-3 py-1 mb-6 bg-white">
          <span className="font-label-mono text-label-mono uppercase tracking-widest text-primary flex items-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Unified Platform for Higher Ed
          </span>
        </div>

        <h1 className="font-h1 text-h1 text-on-surface mb-6 leading-tight">
          Unified Engineering Intelligence for Modern Campus
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-lg">
          Aggregate student performance across GitHub, LeetCode, HackerRank,
          GeeksforGeeks and more. Rank by skill, not just resume.
        </p>

        <div className="flex gap-4">
          <button className="bg-primary-container text-black font-bold px-8 py-4 border-2 border-black shadow-technical uppercase font-label-mono hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all">
            Book a Demo
          </button>
          <button className="bg-white text-black font-bold px-8 py-4 border-2 border-black uppercase font-label-mono hover:bg-gray-50 transition-colors">
            View Platform
          </button>
        </div>
      </div>

      {/* Right — Student Score Card */}
      <div className="md:w-1/2 w-full">
        <div className="bg-white border border-gray-200 p-6 shadow-technical relative">
          {/* ── Header ── */}
          <div className="flex justify-between items-start mb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-primary-container border border-black flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-xs uppercase">AM</span>
              </div>
              <div>
                <p className="font-label-mono text-[10px] text-gray-400 uppercase">
                  Top Talent Profile
                </p>
                <h3 className="font-h3 text-[20px] leading-tight">
                  Arjun Malhotra
                </h3>
                <p className="font-label-mono text-[10px] text-secondary font-bold">
                  Class of 2025 • CSE • Sec 2 • Year 3
                </p>
              </div>
            </div>
            <div className="bg-black text-white px-3 py-2 border-l-4 border-primary-container text-right">
              <p className="font-label-mono text-[9px] opacity-60 uppercase mb-0.5">
                Unified Score
              </p>
              <p className="font-score-display text-score-display text-primary-container leading-none">
                98.4
              </p>
              <p className="font-label-mono text-[9px] text-primary-container flex items-center gap-0.5 mt-0.5 justify-end">
                <ChevronUp size={9} /> Rank #1
              </p>
            </div>
          </div>

          {/* ── Quick Stats Row ── */}
          <div className="grid grid-cols-4 gap-2 mb-5">
            {[
              { icon: Trophy, val: "#1", sub: "Dept Rank" },
              { icon: GitCommitHorizontal, val: "4.2k", sub: "Commits" },
              { icon: Code2, val: "840", sub: "LC Solved" },
              { icon: Star, val: "4.8", sub: "Avg Difficulty" },
            ].map(({ icon: Icon, val, sub }) => (
              <div
                key={sub}
                className="border border-gray-100 p-2.5 text-center"
              >
                <Icon size={14} className="text-primary mx-auto mb-1" />
                <div className="font-h3 text-base font-bold leading-none">
                  {val}
                </div>
                <div className="font-label-mono text-[9px] text-gray-400 uppercase mt-0.5">
                  {sub}
                </div>
              </div>
            ))}
          </div>

          {/* ── Platform Scores ── */}
          <div className="mb-5">
            <p className="font-label-mono text-[10px] font-bold uppercase text-gray-400 mb-3">
              Platform Breakdown
            </p>
            <div className="space-y-2">
              {PLATFORMS.map((p) => (
                <div key={p.label} className="flex items-center gap-3">
                  <span className="font-label-mono text-[10px] font-bold w-20 text-gray-500 uppercase flex-shrink-0">
                    {p.label}
                  </span>
                  <div className="flex-1 bg-gray-100 h-1.5 relative">
                    <div
                      className={`absolute inset-y-0 left-0 ${p.barW} ${p.barColor}`}
                    />
                  </div>
                  <span
                    className={`font-label-mono text-[10px] font-bold w-20 text-right ${p.color} flex-shrink-0`}
                  >
                    {p.value}
                  </span>
                  <span className="font-label-mono text-[9px] text-gray-400 w-24 text-right flex-shrink-0 hidden lg:block">
                    {p.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── LeetCode Difficulty Split ── */}
          <div className="mb-5">
            <p className="font-label-mono text-[10px] font-bold uppercase text-gray-400 mb-2">
              LeetCode Difficulty Split
            </p>
            <div className="flex gap-1 h-2 mb-2 w-full">
              {DIFFICULTIES.map((d) => (
                <div
                  key={d.label}
                  className={`${d.color} h-full`}
                  style={{ width: d.pct }}
                />
              ))}
            </div>
            <div className="flex gap-4">
              {DIFFICULTIES.map((d) => (
                <div key={d.label} className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 ${d.color} flex-shrink-0`} />
                  <span
                    className={`font-label-mono text-[10px] font-bold ${d.textColor}`}
                  >
                    {d.label} {d.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Tech Stack ── */}
          <div className="mb-5">
            <p className="font-label-mono text-[10px] font-bold uppercase text-gray-400 mb-2">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {STACKS.map((s) => (
                <span
                  key={s.label}
                  className={`font-label-mono text-[10px] font-bold px-2 py-0.5 border uppercase ${s.bg}`}
                >
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          {/* ── Heatmap ── */}
          <ActivityHeatmap />
        </div>

        {/* Card caption */}
        <div className="flex items-center gap-2 mt-3 px-1">
          <BarChart2 size={12} className="text-gray-400" />
          <p className="font-label-mono text-[10px] text-gray-400 uppercase">
            Data auto-synced from 5 platforms · Updated 2 mins ago
          </p>
        </div>
      </div>
    </section>
  );
}
