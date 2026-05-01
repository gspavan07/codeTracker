const NAV_LINKS = [
  // { label: "Product", href: "#", active: true },
  // { label: "Features", href: "#features" },
  // { label: "Integrations", href: "#integrations" },
  // { label: "Rankings", href: "#leaderboard" },
  // { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-center items-center px-6 py-4 bg-white border-b border-gray-200">
      <div className="max-w-7xl w-full flex justify-between items-center">
        <div className="flex items-center gap-8">
          <span className="text-xl font-black text-black tracking-tighter font-h2">
            CodeTracker
          </span>
          <div className="hidden md:flex gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={
                  link.active
                    ? "font-h3 font-bold tracking-tight uppercase text-cyan-500 border-b-2 border-cyan-500 pb-1 text-sm"
                    : "font-h3 font-bold tracking-tight uppercase text-gray-600 hover:text-black transition-colors text-sm"
                }
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <a
          href="#contact"
          className="bg-primary-container text-black font-bold px-6 py-2 border border-black shadow-technical active:translate-x-1 active:translate-y-1 active:shadow-none transition-all uppercase text-sm font-label-mono"
        >
          Book a Demo
        </a>
      </div>
    </nav>
  );
}
