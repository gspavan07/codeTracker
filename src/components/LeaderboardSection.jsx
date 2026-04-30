import { useState, useMemo } from "react";
import { Search, Download, RefreshCw, UserRound, ChevronDown } from "lucide-react";

// ─── Static Data ──────────────────────────────────────────────────────────────
const ALL_STUDENTS = [
  { rank: 1, initials: "PR", name: "Penumallu Rama Lokesh Reddy", rollNumber: "23A91A05I2", branch: "CSE",  year: 3, section: 2,  score: 5283 },
  { rank: 2, initials: "SH", name: "Sri Hasini Sripada",          rollNumber: "25B21CS029", branch: "CSE",  year: 2, section: 1,  score: 4791 },
  { rank: 3, initials: "SB", name: "Satya Bhargavi Talatam",      rollNumber: "23A91A05D0", branch: "CSE",  year: 3, section: 2,  score: 4467 },
  { rank: 4, initials: "KS", name: "Kondapalli Sai Teja",         rollNumber: "24B11CS220", branch: "CSE",  year: 2, section: 9,  score: 4286 },
  { rank: 5, initials: "RS", name: "Rokkam Surya Kiran",          rollNumber: "24B11CS381", branch: "CSE",  year: 2, section: 4,  score: 4171 },
  { rank: 6, initials: "SP", name: "S.p.n. Siddardha",            rollNumber: "24B11AI374", branch: "AIML", year: 2, section: 3,  score: 4168 },
  { rank: 7, initials: "KY", name: "Kedarisetti Yashwanth Kumar", rollNumber: "25B21CS031", branch: "CSE",  year: 2, section: 8,  score: 4148 },
  { rank: 8, initials: "KG", name: "Kumari Gnaneswari",           rollNumber: "24B11CS190", branch: "CSE",  year: 2, section: 9,  score: 3929 },
  { rank: 9, initials: "YM", name: "Yedla Mukhesh Kumar",         rollNumber: "22A91A1264", branch: "IT",   year: 4, section: 1,  score: 3718 },
  { rank: 10, initials: "BP", name: "Bandaru Prabha Supriya",     rollNumber: "23A91A6106", branch: "AIML", year: 3, section: 1,  score: 3624 },
  { rank: 11, initials: "NR", name: "Neduri Rajeswar Yadav",      rollNumber: "22A91A05E7", branch: "CSE",  year: 4, section: 3,  score: 3560 },
  { rank: 12, initials: "AM", name: "Arjun Malhotra",             rollNumber: "23A91A0101", branch: "CSE",  year: 3, section: 5,  score: 3480 },
  { rank: 13, initials: "SK", name: "Sanya Kapoor",               rollNumber: "24B11AI210", branch: "AIML", year: 2, section: 6,  score: 3210 },
  { rank: 14, initials: "RV", name: "Rohan Verma",                rollNumber: "22A91A1500", branch: "IT",   year: 4, section: 2,  score: 3095 },
  { rank: 15, initials: "DP", name: "Divya Patel",                rollNumber: "24B11CS305", branch: "CSE",  year: 2, section: 7,  score: 2987 },
];

const BRANCHES = ["All Branches", "CSE", "AIML", "IT"];
const YEARS    = ["All Years", "2", "3", "4"];
const SECTIONS = ["All Sections", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const TOP_N    = ["Top 50", "Top 100", "Top 200", "All"];

const AVATAR_COLORS = [
  "bg-primary-container text-black",
  "bg-secondary text-white",
  "bg-tertiary-container text-black",
  "bg-cyan-700 text-white",
  "bg-indigo-500 text-white",
  "bg-rose-500 text-white",
  "bg-amber-400 text-black",
  "bg-emerald-600 text-white",
];

const RANK_MEDALS = { 1: "🥇", 2: "🥈", 3: "🥉" };

// ─── Sub-Components ───────────────────────────────────────────────────────────
function FilterSelect({ label, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-label-mono text-[10px] text-gray-400 uppercase tracking-widest">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none bg-white border border-gray-300 font-label-mono text-xs px-3 py-2 pr-8 text-on-surface focus:outline-none focus:border-primary cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          size={12}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        />
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function LeaderboardSection() {
  const [branch,  setBranch]  = useState("All Branches");
  const [year,    setYear]    = useState("All Years");
  const [section, setSection] = useState("All Sections");
  const [topN,    setTopN]    = useState("Top 200");
  const [search,  setSearch]  = useState("");

  const filtered = useMemo(() => {
    let list = [...ALL_STUDENTS];

    if (branch  !== "All Branches") list = list.filter((s) => s.branch === branch);
    if (year    !== "All Years")    list = list.filter((s) => String(s.year) === year);
    if (section !== "All Sections") list = list.filter((s) => String(s.section) === section);

    const topLimit = topN === "All" ? Infinity : parseInt(topN.replace("Top ", ""));
    list = list.slice(0, topLimit);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.rollNumber.toLowerCase().includes(q) ||
          s.branch.toLowerCase().includes(q)
      );
    }

    return list;
  }, [branch, year, section, topN, search]);

  return (
    <section id="leaderboard" className="max-w-7xl mx-auto px-10 py-24 border-t border-gray-200">
      {/* Section Header */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="font-h2 text-h2 mb-3">Institutional Leaderboard</h2>
          <p className="text-on-surface-variant max-w-xl">
            Real-time rankings across the entire engineering department. Filter by
            branch, year, section, and more.
          </p>
        </div>
        <button className="font-label-mono text-sm font-bold text-primary border-b-2 border-primary pb-1 hover:text-black hover:border-black transition-all">
          View All Students
        </button>
      </div>

      {/* Filter + Search Bar */}
      <div className="bg-white border border-gray-200 px-6 py-4 mb-0 border-b-0 flex flex-wrap gap-4 items-end justify-between">
        {/* Dropdowns */}
        <div className="flex flex-wrap gap-4 items-end">
          <FilterSelect label="Branch"  options={BRANCHES} value={branch}  onChange={setBranch}  />
          <FilterSelect label="Year"    options={YEARS}    value={year}    onChange={setYear}    />
          <FilterSelect label="Section" options={SECTIONS} value={section} onChange={setSection} />
          <FilterSelect label="Top"     options={TOP_N}    value={topN}    onChange={setTopN}    />
        </div>

        {/* Search + Actions */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 font-label-mono text-xs focus:outline-none focus:border-primary w-52"
            />
          </div>

          <button className="flex items-center gap-2 bg-secondary text-white font-label-mono text-xs font-bold px-4 py-2 border border-black shadow-technical active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all uppercase">
            <Download size={13} />
            Download
          </button>

          <button className="flex items-center gap-2 bg-emerald-600 text-white font-label-mono text-xs font-bold px-4 py-2 border border-black shadow-technical active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all uppercase">
            <RefreshCw size={13} />
            Update Rankings
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-black overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-black">
              {["Rank", "Student", "Roll Number", "Branch", "Year", "Section", "Score", "Actions"].map((h) => (
                <th key={h} className="p-5 font-label-mono text-xs uppercase whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-10 text-center font-label-mono text-xs text-gray-400 uppercase">
                  No students match the selected filters.
                </td>
              </tr>
            ) : (
              filtered.map((student, idx) => {
                const avatarColor = AVATAR_COLORS[(student.rank - 1) % AVATAR_COLORS.length];
                const medal = RANK_MEDALS[student.rank];
                return (
                  <tr key={student.rollNumber} className="hover:bg-gray-50 transition-colors">
                    {/* Rank */}
                    <td className="p-5 font-h3 text-lg">
                      {medal ? (
                        <span title={`Rank ${student.rank}`}>{medal}</span>
                      ) : (
                        <span className="text-gray-700">{String(student.rank).padStart(2, "0")}</span>
                      )}
                    </td>

                    {/* Student */}
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full border border-black flex items-center justify-center flex-shrink-0 ${avatarColor}`}>
                          <span className="font-bold text-[10px] uppercase">{student.initials}</span>
                        </div>
                        <span className="font-bold text-sm whitespace-nowrap">{student.name}</span>
                      </div>
                    </td>

                    {/* Roll Number */}
                    <td className="p-5">
                      <span className="font-label-mono text-xs text-gray-600 bg-gray-50 px-2 py-1 border border-gray-200">
                        {student.rollNumber}
                      </span>
                    </td>

                    {/* Branch */}
                    <td className="p-5">
                      <span className="font-label-mono text-xs font-bold text-primary">
                        {student.branch}
                      </span>
                    </td>

                    {/* Year */}
                    <td className="p-5 font-label-mono text-xs text-center">
                      {student.year}
                    </td>

                    {/* Section */}
                    <td className="p-5 font-label-mono text-xs text-center">
                      {student.section}
                    </td>

                    {/* Score */}
                    <td className="p-5">
                      <div className="bg-black text-white px-3 py-1 inline-flex items-center border-l-2 border-primary-container">
                        <span className="font-score-display text-sm font-bold">
                          {student.score.toLocaleString()}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-5">
                      <button
                        title="View Profile"
                        className="w-8 h-8 flex items-center justify-center border border-gray-200 hover:border-primary hover:text-primary transition-colors text-gray-400"
                      >
                        <UserRound size={15} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {/* Table Footer */}
        <div className="border-t border-gray-100 px-5 py-3 bg-gray-50 flex items-center justify-between">
          <span className="font-label-mono text-[10px] text-gray-400 uppercase">
            Showing {filtered.length} of {ALL_STUDENTS.length} students
          </span>
          <span className="font-label-mono text-[10px] text-gray-400 uppercase">
            Last updated: Live
          </span>
        </div>
      </div>
    </section>
  );
}
