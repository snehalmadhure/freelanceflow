const Testimonials = ({ testimonials }) => {
  return (
    <section className="mt-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Testimonials</span>
          <h2 className="mt-4 text-3xl font-semibold text-white">Loved by clients and freelancers alike.</h2>
        </div>
        <p className="max-w-xl text-slate-400">Read why teams choose Workzen to scale work faster and with more confidence.</p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {testimonials.map((item) => (
          <div key={item.name} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-7 shadow-soft transition hover:-translate-y-1 hover:border-cyan-400/20">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-indigo-500/10 text-2xl text-indigo-300">{item.avatar}</div>
              <div>
                <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                <p className="text-sm text-slate-400">{item.role}</p>
              </div>
            </div>
            <p className="mt-6 text-slate-300">“{item.feedback}”</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
