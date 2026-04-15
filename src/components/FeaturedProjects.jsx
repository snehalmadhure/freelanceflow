const FeaturedProjects = ({ projects }) => {
  return (
    <section id="projects" className="mt-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Featured projects</span>
          <h2 className="mt-4 text-3xl font-semibold text-white">Browse handpicked briefs ready for action.</h2>
        </div>
        <p className="max-w-xl text-slate-400">Projects are curated to highlight diverse skills across design, development, marketing, and business growth.</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {projects.map((project) => (
          <article key={project.title} className="group rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <span className="rounded-full bg-slate-950/80 px-3 py-1 text-sm text-cyan-300">{project.budget}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <span key={skill} className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                  {skill}
                </span>
              ))}
            </div>
            <button className="mt-8 inline-flex rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400">
              Apply now
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
