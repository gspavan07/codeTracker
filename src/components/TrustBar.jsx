const PLATFORMS = [
  "GitHub",
  "LeetCode",
  "CodeChef",
  "HackerRank",
  "GeeksforGeeks",
];

export default function TrustBar() {
  return (
    <section className="bg-white border-y border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-10">
        <p className="text-center font-label-mono text-xs text-gray-400 uppercase tracking-widest mb-8">
          Data Aggregated From Leading Platforms
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-60">
          {PLATFORMS.map((name) => (
            <span key={name} className="font-bold text-xl font-h3">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
