import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import {
  EXPERIENCES,
  HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 space-y-20">
        {/* Hero */}
        <section className="pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="h-16 w-16 shrink-0 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl font-bold tracking-wider shadow-sm">
              {PROFILE.initials}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1 mb-3">
                <MapPin className="h-3.5 w-3.5 text-blue-600" />
                {PROFILE.location}
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
                {PROFILE.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-blue-600 mt-1">
                {PROFILE.title}
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </Link>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <Mail className="h-4 w-4" />
              Contact
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-slate-600">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-blue-600 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </section>

        {/* Highlights */}
        <section aria-label="Career Highlights">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs"
              >
                <p className="text-2xl font-bold text-slate-900">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-blue-600 mt-1">
                  {item.label}
                </p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Featured Projects
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Web, mobile, and product systems built end-to-end.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Note: Demo backends are hosted on Render&apos;s free tier and may
                take ~30–50s to wake on the first request.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl bg-white border border-slate-200 p-6 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <div>
                  <span className="inline-block text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-2.5 py-0.5">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 mt-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-slate-700 bg-slate-100 rounded-md px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {(project.slug || (project.links && project.links.length > 0)) && (
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      {project.slug && (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 hover:text-blue-600"
                        >
                          Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      {project.links?.map((link) =>
                        link.href.startsWith("http") ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                          >
                            {link.label}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                          >
                            {link.label}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Experience</h2>
              <p className="text-sm text-slate-600 mt-1">
                6+ years building payment platforms and distributed backend
                services.
              </p>
            </div>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Full Resume
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="rounded-xl bg-white border border-slate-200 p-6 shadow-xs"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {exp.role}, {exp.company}
                    </h3>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {exp.client ? `Client: ${exp.client} · ` : ""}
                      {exp.location}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-slate-500">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-4 list-disc list-inside space-y-1.5 text-sm text-slate-600 leading-relaxed">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Core Technical Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-xl bg-white border border-slate-200 p-6 shadow-xs"
              >
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="rounded-2xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold">Let&apos;s work together</h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl">
              Open to Senior Software Engineer roles and interesting backend or
              full-stack product collaborations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
