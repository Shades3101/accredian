export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="text-lg font-semibold text-white">Accredian Enterprise</p>
          <p className="mt-3 max-w-xs text-sm text-slate-400">
            Outcome-driven workforce upskilling solutions for fast-growing teams.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-200">Quick links</p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            <a href="#programs" className="hover:text-white">Programs</a>
            <a href="#why-us" className="hover:text-white">Why us</a>
            <a href="#impact" className="hover:text-white">Impact</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-200">Contact</p>
          <p className="mt-3 text-sm text-slate-400">enterprise@accredian.com</p>
          <p className="text-sm text-slate-400">+91 99999 88888</p>
        </div>
      </div>
    </footer>
  );
}
