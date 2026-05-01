import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Eye, Database, Server, Lock, Mail } from "lucide-react";

const EFFECTIVE_DATE = "1 May 2026";

const SECTIONS = [
  {
    icon: Eye,
    title: "1. Information We Collect",
    content: [
      {
        subtitle: "1.1 Student Information (provided by Institution)",
        items: [
          "Full name and student roll number",
          "Branch, year, and section of study",
          "College-issued email address",
        ],
      },
      {
        subtitle: "1.2 Platform Usernames (provided by Student)",
        items: [
          "GitHub username — connected via GitHub OAuth 2.0",
          "LeetCode, HackerRank, GeeksforGeeks, and CodeChef usernames — provided manually by the student",
        ],
      },
      {
        subtitle: "1.3 Automatically Collected Data",
        items: [
          "Public coding activity, problem-solving statistics, and repository data fetched from platforms using the usernames provided",
          "GitHub profile data fetched through GitHub's official OAuth API after student authorization",
          "All other platform data is fetched exclusively from publicly available information on those platforms",
        ],
      },
    ],
  },
  {
    icon: Database,
    title: "2. How We Use Your Information",
    content: [
      {
        subtitle: null,
        items: [
          "To compute and display unified performance scores and rankings within your institution's CodeTracker dashboard",
          "To enable your institution's placement team to identify and recommend students for placement opportunities",
          "To generate reports and analytics for authorized institution administrators",
          "To maintain and improve the CodeTracker platform",
          "To respond to support queries sent to support@ofzen.in",
        ],
      },
    ],
  },
  {
    icon: Shield,
    title: "3. Data Sharing & Access",
    content: [
      {
        subtitle: null,
        items: [
          "Student data is accessible to authorized administrators of the institution that purchased the CodeTracker license",
          "The CodeTracker team at Ofzen Technologies may access data strictly for support, maintenance, and debugging purposes — only with explicit written permission from the institution",
          "We do not sell, rent, or share student data with any third-party advertisers or external organizations",
          "Recruiters or companies are not granted direct access to student data unless the institution explicitly enables and authorizes such access through platform settings",
        ],
      },
    ],
  },
  {
    icon: Server,
    title: "4. Data Storage & Security",
    content: [
      {
        subtitle: null,
        items: [
          "All data is stored on servers located within India, hosted on industry-standard cloud infrastructure (such as AWS or equivalent)",
          "We implement appropriate technical and organizational measures to protect your data against unauthorized access, disclosure, alteration, or destruction",
          "GitHub OAuth tokens are stored securely and are never exposed to third parties",
          "Public platform data is fetched over encrypted HTTPS connections",
        ],
      },
    ],
  },
  {
    icon: Lock,
    title: "5. Data Retention",
    content: [
      {
        subtitle: null,
        items: [
          "Student data is retained for the duration of the institution's active subscription with CodeTracker",
          "The retention period for individual student records is determined by the institution in accordance with its own data retention policies",
          "Upon termination of an institution's subscription, data may be exported by the institution and will be deleted from our servers within 30 days of written request",
        ],
      },
    ],
  },
  {
    icon: Eye,
    title: "6. Student Rights",
    content: [
      {
        subtitle: null,
        items: [
          "Students may request to view the data held about them by contacting their institution's designated administrator",
          "Requests for data correction or deletion must be routed through the institution, which holds administrative authority over the account",
          "Students may revoke GitHub OAuth access at any time through their GitHub account settings",
        ],
      },
    ],
  },
  {
    icon: Mail,
    title: "7. Contact Us",
    content: [
      {
        subtitle: null,
        items: [
          "For any privacy-related queries, concerns, or requests, please write to us at: support@ofzen.in",
          "Ofzen Technologies, Bengaluru, Karnataka, India",
          "We aim to respond to all privacy inquiries within 7 business days",
        ],
      },
    ],
  },
];

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Top Nav Bar */}
      <nav className="fixed top-0 w-full z-50 flex justify-center items-center px-6 py-4 bg-white border-b border-gray-200">
        <div className="max-w-7xl w-full flex justify-between items-center">
          <Link to="/" className="text-xl font-black text-black tracking-tighter font-h2">
            CodeTracker
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 font-label-mono text-xs uppercase text-gray-600 hover:text-black transition-colors font-bold"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-10 pt-32 pb-24">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-block border border-black px-3 py-1 mb-6 bg-white">
            <span className="font-label-mono text-label-mono uppercase tracking-widest text-primary flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Legal Document
            </span>
          </div>
          <h1 className="font-h1 text-h1 text-on-surface mb-4">Privacy Policy</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl">
            This Privacy Policy describes how <strong>Ofzen Technologies</strong> ("we", "us", "our")
            collects, uses, stores, and protects information in connection with the{" "}
            <strong>CodeTracker</strong> platform.
          </p>
          <div className="flex gap-6 mt-6">
            <div className="border border-gray-200 px-4 py-2 bg-white">
              <p className="font-label-mono text-[10px] text-gray-400 uppercase mb-1">Effective Date</p>
              <p className="font-label-mono text-xs font-bold">{EFFECTIVE_DATE}</p>
            </div>
            <div className="border border-gray-200 px-4 py-2 bg-white">
              <p className="font-label-mono text-[10px] text-gray-400 uppercase mb-1">Jurisdiction</p>
              <p className="font-label-mono text-xs font-bold">Andhra Pradesh, India</p>
            </div>
            <div className="border border-gray-200 px-4 py-2 bg-white">
              <p className="font-label-mono text-[10px] text-gray-400 uppercase mb-1">Contact</p>
              <p className="font-label-mono text-xs font-bold">support@ofzen.in</p>
            </div>
          </div>
        </div>

        {/* Scope Notice */}
        <div className="bg-primary/5 border-l-4 border-primary p-6 mb-12">
          <p className="font-label-mono text-xs uppercase text-primary font-bold mb-2">Scope</p>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            This policy applies to students and institutions using CodeTracker within India.
            CodeTracker is a B2B SaaS product — institutions purchase licenses, and students
            access the platform through their institution's subscription. This policy governs
            the data of all parties involved.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-12">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.title} className="bg-white border border-gray-200 p-8 hover:border-primary-container transition-colors">
                <div className="flex items-center gap-3 mb-6">
                  <Icon size={20} className="text-primary flex-shrink-0" />
                  <h2 className="font-h3 text-h3">{section.title}</h2>
                </div>
                <div className="space-y-6">
                  {section.content.map((block, i) => (
                    <div key={i}>
                      {block.subtitle && (
                        <p className="font-label-mono text-xs uppercase font-bold text-on-surface mb-3 tracking-wide">
                          {block.subtitle}
                        </p>
                      )}
                      <ul className="space-y-2">
                        {block.items.map((item, j) => (
                          <li key={j} className="flex gap-3 text-on-surface-variant text-sm leading-relaxed">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-16 border-t border-gray-200 pt-10 text-center">
          <p className="font-label-mono text-xs text-gray-400 uppercase">
            © 2026 Ofzen Technologies, Bengaluru, Karnataka. All rights reserved.
          </p>
          <p className="font-label-mono text-xs text-gray-400 mt-2">
            This policy was last updated on {EFFECTIVE_DATE}.{" "}
            <Link to="/terms" className="text-primary underline hover:text-black transition-colors">
              View Terms of Service →
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
