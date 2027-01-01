import { Facebook, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Social() {
  const socials = [
    {
      title: "GitHub",
      icon: Github,
      href: PROFILE.github,
      external: true,
    },
    {
      title: "LinkedIn",
      icon: Linkedin,
      href: PROFILE.linkedin,
      external: true,
    },
    {
      title: "Email",
      icon: Mail,
      href: `mailto:${PROFILE.email}`,
      external: false,
    },
    {
      title: "Facebook",
      icon: Facebook,
      href: "https://fb.com/priyojit.kharibam",
      external: true,
    },
  ];

  return (
    <ul className="flex items-center gap-3">
      {socials.map((item) => (
        <li key={item.title}>
          <a
            href={item.href}
            aria-label={item.title}
            title={item.title}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-colors"
          >
            <item.icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
