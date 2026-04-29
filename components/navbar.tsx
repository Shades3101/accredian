export type NavItem = {
  label: string;
  href: string;
};

export function Navbar({ items }: { items: NavItem[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#home" className="text-lg font-semibold tracking-tight text-slate-900">
          Accredian Enterprise
        </a>

        <ul className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <a className="transition hover:text-blue-700" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          Book Demo
        </a>
      </nav>
    </header>
  );
}
