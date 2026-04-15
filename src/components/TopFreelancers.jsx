const TopFreelancers = ({ freelancers }) => {
  return (
    <section className="mt-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Top freelancers</span>
          <h2 className="mt-4 text-3xl font-semibold text-white">Hire leading talent from every category.</h2>
        </div>
        <p className="max-w-xl text-slate-400">Our top freelancers bring strong ratings, niche expertise, and fast delivery to your next project.</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {freelancers.map((freelancer) => (
          <div key={freelancer.name} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-7 shadow-soft transition hover:-translate-y-1 hover:border-cyan-400/20">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-2xl text-cyan-300">👤</div>
              <div>
                <h3 className="text-xl font-semibold text-white">{freelancer.name}</h3>
                <p className="text-sm text-slate-400">{freelancer.role}</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap gap-2">
                {freelancer.skills.map((skill) => (
                  <span key={skill} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
                Rating <span className="font-semibold text-white">{freelancer.rating}</span>
              </div>
            </div>
            <button className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
              Hire {freelancer.name.split(' ')[0]}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopFreelancers;
