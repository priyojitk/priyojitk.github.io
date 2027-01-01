import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.slug).map((p) => ({ slug: p.slug! }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Priyojit Kharibam`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 space-y-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <section className="rounded-xl bg-white border border-slate-200 p-8 shadow-xs space-y-6">
          <div>
            <span className="inline-block text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-3 py-0.5">
              {project.category}
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 mt-3">
              {project.title}
            </h1>
            {project.packageId && (
              <p className="text-xs font-mono text-slate-500 mt-1.5">
                Developer: {PROFILE.developerName} · Android Package:{" "}
                {project.packageId}
              </p>
            )}
            <p className="text-base text-slate-600 mt-4 leading-relaxed">
              {project.overview ?? project.description}
            </p>
          </div>

          {project.features && project.features.length > 0 && (
            <div className="pt-4 border-t border-slate-100">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
                Key Features
              </h2>
              <ul className="mt-3 list-disc list-inside space-y-1.5 text-sm text-slate-600">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-slate-700 bg-slate-100 border border-slate-200 rounded-md px-2.5 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
              >
                {link.label}
                <ExternalLink className="h-4 w-4" />
              </a>
            ))}

            {project.privacyPolicy && (
              <Link
                href={`/projects/${project.slug}/privacy-policy`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                Privacy Policy
              </Link>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
