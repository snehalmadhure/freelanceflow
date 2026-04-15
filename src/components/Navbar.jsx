import { useNavigate } from 'react-router-dom';

const Navbar = ({ links }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-0">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 text-xl font-semibold text-white hover:opacity-80 transition cursor-pointer">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 text-slate-950 shadow-soft">W</span>
          Workzen
        </button>
        <nav className="hidden items-center gap-8 md:flex">
          {links.slice(0, 3).map((link) => (
            <a key={link.label} href={link.href} className="text-slate-300 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <button onClick={() => navigate('/login')} className="text-slate-300 transition hover:text-white font-medium">
            Sign In
          </button>
          <button onClick={() => navigate('/login')} className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
