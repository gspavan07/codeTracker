import { AlertCircle, RefreshCw, BarChart3, ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";

const SOURCES = ["LeetCode", "GitHub", "GFG", "HackerRank", "CodeChef"];
const OUTPUTS = ["Rankings", "Analytics", "Insights"];

function useIntersectionFade(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0");
          el.classList.remove("opacity-0", "translate-y-8");
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}

function DataFlowDiagram() {
  const ref = useRef(null);
  useIntersectionFade(ref);

  return (
    <div
      ref={ref}
      className="bg-white border border-gray-200 p-8 shadow-technical flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden opacity-0 translate-y-8 transition-all duration-700 ease-out"
    >
      {/* Sources */}
      <div className="flex gap-4 mb-8 justify-center flex-wrap w-full max-w-xs">
        {SOURCES.map((s) => (
          <div
            key={s}
            className="px-4 py-2 text-center border border-gray-200 rounded-full text-xs font-label-mono bg-gray-50"
          >
            {s}
          </div>
        ))}
      </div>

      {/* Arrow Down */}
      <div className="mb-8">
        <ArrowDown size={36} className="text-primary animate-bounce" />
      </div>

      {/* Core */}
      <div className="w-32 h-32 bg-secondary flex items-center justify-center text-white text-center p-4 shadow-technical mb-8">
        <span className="font-label-mono text-xs font-bold">
          CODE
          <br />
          TRACKER
        </span>
      </div>

      {/* Arrow Down */}
      <div className="mb-8">
        <ArrowDown size={36} className="text-primary" />
      </div>

      {/* Outputs */}
      <div className="flex gap-4">
        {OUTPUTS.map((o) => (
          <div
            key={o}
            className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 text-xs font-label-mono"
          >
            {o}
          </div>
        ))}
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
    </div>
  );
}

export default function SolutionSection() {
  const leftRef = useRef(null);
  useIntersectionFade(leftRef);

  return (
    <section className="max-w-7xl mx-auto px-10 py-24 border-t border-gray-200">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-block bg-primary/10 px-4 py-1 mb-6 rounded-full">
          <span className="font-label-mono text-[10px] uppercase tracking-widest text-primary font-bold">
            The Solution
          </span>
        </div>
        <h2 className="font-h1 text-4xl md:text-5xl mb-6">
          One Platform. Complete Clarity.
        </h2>
        <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
          CodeTracker replaces disconnected tools with a centralized, automated,
          and intelligent performance tracking system.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left — Problem + Features */}
        <div
          ref={leftRef}
          className="space-y-8 opacity-0 translate-y-8 transition-all duration-700 ease-out"
        >
          <div>
            <h3 className="font-h3 text-2xl mb-4 flex items-center gap-3">
              <AlertCircle size={24} className="text-error" />
              Manual Data, Fragmented Insights
            </h3>
            <p className="text-on-surface-variant leading-relaxed">
              College placement teams currently spend hundreds of hours manually
              checking students' profiles across multiple platforms. This data
              is inconsistent, impossible to verify at scale, and leads to
              missed opportunities for top talent.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-white border border-gray-100">
              <RefreshCw
                size={20}
                className="text-primary flex-shrink-0 mt-0.5"
              />
              <div>
                <p className="font-bold">Automated Syncing</p>
                <p className="text-sm text-on-surface-variant">
                  Scheduled and on-demand data collection ensures dashboards
                  always reflect current student activity.
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-white border border-gray-100">
              <BarChart3
                size={20}
                className="text-primary flex-shrink-0 mt-0.5"
              />
              <div>
                <p className="font-bold">Normalized Analytics</p>
                <p className="text-sm text-on-surface-variant">
                  Performance scores are standardized across platforms so
                  comparisons are fair and meaningful.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Data Flow Diagram */}
        <DataFlowDiagram />
      </div>
    </section>
  );
}
