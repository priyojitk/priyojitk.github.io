import Link from "next/link";

export default function Header() {
  const links = [
    { title: "Projects", ref: "/#projects" },
    { title: "Experience", ref: "/#experience" },
    { title: "Skills", ref: "/#skills" },
    { title: "Resume", ref: "/resume" },
  ];

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-5xl mx-auto flex flex-wrap justify-between items-center gap-4 px-6 py-4">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-slate-900 hover:text-blue-600 transition-colors"
        >
          Priyojit Kharibam
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-sm font-medium">
          <ul className="flex flex-wrap items-center gap-5">
            {links.map((menu) => (
              <li key={menu.ref}>
                <Link
                  href={menu.ref}
                  className="text-slate-600 hover:text-slate-900 transition-colors"
                >
                  {menu.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
