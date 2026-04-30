import { Link } from "react-router-dom";

const FOOTER_LINKS = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
  { label: "Support", to: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="w-full py-12 px-6 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
        <div className="mb-8 md:mb-0">
          <span className="text-lg font-bold text-black font-h3">
            CodeTracker
          </span>
          <p className="font-label-mono text-xs uppercase mt-2 text-gray-500">
            © 2026 Ofzen Technologies. All rights reserved.
            <br />
            Built for Engineering Excellence.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 justify-center">
          {FOOTER_LINKS.map((link) =>
            link.to.startsWith("/") ? (
              <Link
                key={link.label}
                to={link.to}
                className="font-label-mono text-xs uppercase text-gray-500 hover:text-cyan-400 underline decoration-cyan-400 transition-colors"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.to}
                className="font-label-mono text-xs uppercase text-gray-500 hover:text-cyan-400 underline decoration-cyan-400 transition-colors"
              >
                {link.label}
              </a>
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
