const FinalCTA = () => {
  return (
    <section className="mt-20 rounded-[2.5rem] bg-gradient-to-r from-indigo-600 via-cyan-500 to-slate-700 px-8 py-12 shadow-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">Ready to launch</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Start your journey today with Workzen.</h2>
          <p className="mt-5 text-lg leading-8 text-cyan-100/90">Whether you are hiring talent or building your freelance career, Workzen gives you a beautiful home for every step.</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a href="#signup" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
            Join as Freelancer
          </a>
          <a href="#projects" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
            Post a Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
