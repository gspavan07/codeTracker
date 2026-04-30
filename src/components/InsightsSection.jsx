import { TrendingUp, Shield, FileDown } from "lucide-react";

const EXPORT_FORMATS = [
  { label: "PDF", color: "bg-red-50 text-red-600 border-red-200" },
  { label: "CSV", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { label: "Excel", color: "bg-green-50 text-green-700 border-green-200" },
];

// External image from original HTML
const CAMPUS_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD3lVjYNI1ySP_gx6Obr5kh14NCUEhG7RbDecFO66b5m-7LrF-mepQPchPNwayXJp7beBx3ZYflPoYbFV2EuzWWkWOy_dBFQiHjvJcR1JRCFK4qHhKxNRztkb3Z09Xz3-0snNpVIqx2gM6Ci9kM2sEhnNbrSEJcFC5Act4OtRN6DtdsAPuGHJf6AxxP6_ao3DEQnGvVUWBfjgkDOwAMKwQO5iuLJxnFyXndRL1xOxU-yjDo7Qr6-lUhaosNOd-T1NeaYpZ6HG7Oczw";

export default function InsightsSection() {
  return (
    <section className="max-w-7xl mx-auto px-10 py-24 border-t border-gray-200">
      <h2 className="font-h2 text-h2 mb-12">Placement Insights Engine</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bento 1 — Algorithmic Proficiency (wide) */}
        <div className="md:col-span-2 bg-white border border-gray-200 p-8 hover:border-primary-container transition-colors group">
          <div className="flex justify-between items-start mb-12">
            <TrendingUp size={36} className="text-primary" />
            <div className="text-right">
              <p className="font-label-mono text-xs uppercase text-gray-500">
                Live Metric
              </p>
              <p className="font-h3 text-h3 text-primary">+28%</p>
            </div>
          </div>
          <h3 className="font-h3 text-h3 mb-4">
            Algorithmic Proficiency Tracking
          </h3>
          <p className="text-on-surface-variant max-w-md">
            Our engine analyzes the complexity of solved problems on LeetCode
            and Codeforces, filtering out 'easy' grinds to identify true problem
            solvers.
          </p>
        </div>

        {/* Bento 2 — Integrity Shield (dark) */}
        <div className="bg-black text-white p-8 group">
          <Shield size={36} className="text-primary-container mb-12" />
          <h3 className="font-h3 text-h3 mb-4 text-white">Integrity Shield</h3>
          <p className="text-gray-400">
            Advanced plagiarism detection across GitHub commits and platform
            solutions ensures the rankings are earned, not copied.
          </p>
          <div className="mt-12 w-full h-1 bg-gray-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary-container w-2/3" />
          </div>
        </div>

        {/* Bento 3 — Smart Exports */}
        <div className="bg-white border border-gray-200 p-8 group hover:border-primary-container transition-colors">
          <FileDown size={36} className="text-secondary mb-6" />
          <h3 className="font-h3 text-h3 mb-4">Smart Exports</h3>
          <p className="text-on-surface-variant mb-8">
            Download full leaderboards, student performance summaries, and
            placement reports in your preferred format — ready for placement
            drives instantly.
          </p>
          <div className="flex flex-wrap gap-2">
            {EXPORT_FORMATS.map((fmt) => (
              <span
                key={fmt.label}
                className={`font-label-mono text-[10px] px-3 py-1 border font-bold uppercase ${fmt.color}`}
              >
                {fmt.label}
              </span>
            ))}
          </div>
        </div>

        {/* Bento 4 — CTA (wide) */}
        <div className="md:col-span-2 bg-primary-container p-8 border border-black shadow-technical flex flex-col md:flex-row gap-8 items-center">
          <div className="md:w-1/2">
            <h3 className="font-h3 text-h3 mb-4 text-black">
              Ready to modernize your campus hiring?
            </h3>
            <p className="text-black font-medium mb-6">
              Join 50+ elite engineering universities using CodeTracker to drive
              high-value placements.
            </p>
            <button className="bg-black text-white px-8 py-3 font-bold font-label-mono uppercase hover:opacity-90 transition-opacity">
              Request Institution Audit
            </button>
          </div>
          <div className="md:w-1/2">
            <img
              src={CAMPUS_IMG}
              alt="Collaborative engineering workspace"
              className="w-full h-48 object-cover border border-black grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
