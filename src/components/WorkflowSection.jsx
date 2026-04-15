const WorkflowSection = ({ clientSteps, freelancerSteps }) => {
  return (
    <section id="workflow" className="mt-20 flex flex-col gap-10">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-soft">
          <div className="mb-6">
            <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">For clients</span>
            <h2 className="mt-4 text-3xl font-semibold text-white">Post, review, and hire with ease.</h2>
          </div>
          <div className="space-y-5">
            {clientSteps.map((step, index) => (
              <div key={step.title} className="rounded-3xl border border-white/5 bg-slate-950/80 p-5">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/10 text-2xl text-cyan-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-slate-400">{step.description}</p>
                <div className="mt-3 text-sm text-slate-500">Step {index + 1}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-soft">
          <div className="mb-6">
            <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">For freelancers</span>
            <h2 className="mt-4 text-3xl font-semibold text-white">Browse, apply, and get paid fast.</h2>
          </div>
          <div className="space-y-5">
            {freelancerSteps.map((step, index) => (
              <div key={step.title} className="rounded-3xl border border-white/5 bg-slate-950/80 p-5">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-3xl bg-indigo-500/10 text-2xl text-indigo-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-slate-400">{step.description}</p>
                <div className="mt-3 text-sm text-slate-500">Step {index + 1}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
