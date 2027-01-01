import Link from "next/link";
import Social from "../social/social";
import { CURRENT_YEAR } from "@/config";
import { PROFILE } from "@/data/portfolio";

const footers = [
  {
    title: "Portfolio",
    links: [
      { name: "Projects", ref: "/#projects" },
      { name: "Experience", ref: "/#experience" },
      { name: "Skills", ref: "/#skills" },
    ],
  },
  {
    title: "Tools",
    links: [{ name: "UUID Tools", ref: "/uuid" }],
  },
  {
    title: "Other",
    links: [{ name: "Disclaimer", ref: "/disclaimer" }],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-100">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <p className="font-semibold text-slate-900">{PROFILE.name}</p>
            <p className="text-sm text-slate-600 mt-1">
              {PROFILE.title} · {PROFILE.location}
            </p>
            <div className="mt-4">
              <Social />
            </div>
          </div>
          {footers.map((footer) => (
            <div key={footer.title}>
              <h5 className="font-semibold text-slate-900 text-sm">
                {footer.title}
              </h5>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {footer.links.map((link) => (
                  <li key={link.ref}>
                    <Link
                      className="text-slate-600 hover:text-slate-900 transition-colors"
                      href={link.ref}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-slate-900 text-slate-300 text-center text-xs py-3">
        &copy; {CURRENT_YEAR} {PROFILE.name}
      </div>
    </footer>
  );
}
