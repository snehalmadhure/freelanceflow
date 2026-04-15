const SecurePayments = ({ features }) => {
  return (
    <section className="mt-20 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-soft">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Secure payments</span>
          <h2 className="text-3xl font-semibold text-white">Payments built for modern freelance trust.</h2>
          <p className="text-slate-400">From escrow protection to instant invoices, Workzen keeps every transaction clear and reliable for both clients and freelancers.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-3xl border border-white/10 bg-slate-950/90 p-5">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-indigo-500/10 text-2xl text-indigo-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecurePayments;
