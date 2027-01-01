import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.slug && p.privacyPolicy).map((p) => ({
    slug: p.slug!,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug && p.privacyPolicy);
  if (!project) return { title: "Privacy Policy Not Found" };
  return {
    title: `Privacy Policy — ${project.title} | ${PROFILE.developerName}`,
    description: `Privacy Policy for ${project.title}${
      project.packageId ? ` (${project.packageId})` : ""
    }.`,
  };
}

export default async function ProjectPrivacyPolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug && p.privacyPolicy);
  if (!project || !project.privacyPolicy) notFound();

  const policy = project.privacyPolicy;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 space-y-6">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {project.title}
        </Link>

        <article className="rounded-xl bg-white border border-slate-200 p-8 shadow-xs space-y-6 text-sm text-slate-700 leading-relaxed">
          <header className="border-b border-slate-200 pb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Privacy Policy
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {project.title}
            </h1>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>Developer: {PROFILE.developerName}</span>
              {project.packageId && (
                <span className="font-mono">Package: {project.packageId}</span>
              )}
              <span>Last updated: {policy.lastUpdated}</span>
            </div>
          </header>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              1. Overview
            </h2>
            <p>{policy.summary}</p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              2. Information We Collect
            </h2>
            {policy.collectsPersonalData && policy.dataCollected.length > 0 ? (
              <ul className="list-disc list-inside space-y-2">
                {policy.dataCollected.map((item) => (
                  <li key={item.label}>
                    <span className="font-semibold text-slate-900">
                      {item.label}:
                    </span>{" "}
                    {item.purpose}
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                This application does not collect, store, or transmit any
                personal data such as your name, email address, location, or
                device identifiers.
              </p>
            )}
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              3. Third-Party Services &amp; Storage
            </h2>
            <p>
              The application may rely on the following third-party services to
              operate:
            </p>
            <ul className="list-disc list-inside space-y-1.5">
              {policy.thirdPartyServices.map((service) => (
                <li key={service.name}>
                  <span className="font-semibold text-slate-900">
                    {service.name}:
                  </span>{" "}
                  {service.purpose}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              4. Data Retention &amp; Deletion
            </h2>
            <p>{policy.dataRetentionAndDeletion}</p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              5. Children&apos;s Privacy
            </h2>
            <p>
              This application is not directed toward children under the age of
              13, and we do not knowingly collect personal information from
              children.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              6. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated revision date.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              7. Contact Us
            </h2>
            <p>
              If you have any questions or data deletion requests regarding this
              Privacy Policy, contact{" "}
              <a
                href={`mailto:${PROFILE.developerEmail}`}
                className="text-blue-600 hover:underline font-medium"
              >
                {PROFILE.developerEmail}
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
