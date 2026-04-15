const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 py-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-0">
        <div>
          <div className="flex items-center gap-3 text-xl font-semibold text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-500 text-slate-950">W</span>
            Workzen
          </div>
          <p className="mt-4 max-w-sm text-sm text-slate-500">Build projects, hire dependable freelancers, and simplify payments with one modern marketplace.</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm sm:gap-10">
          <a href="#about" className="transition hover:text-white">About</a>
          <a href="#contact" className="transition hover:text-white">Contact</a>
          <a href="#privacy" className="transition hover:text-white">Privacy Policy</a>
          <a href="#terms" className="transition hover:text-white">Terms</a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 px-6 text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-0">
        <p className="text-sm">© 2026 Workzen. All rights reserved.</p>
        <div className="flex items-center gap-4 text-xl text-slate-500">
          <a href="#" className="transition hover:text-white">👍</a>
          <a href="#" className="transition hover:text-white">🐦</a>
          <a href="#" className="transition hover:text-white">💼</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
