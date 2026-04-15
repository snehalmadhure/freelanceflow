import { useMemo } from 'react';
import { Briefcase, DollarSign, Award, Users } from 'lucide-react';

const HeroSection = ({ heroRole, setHeroRole }) => {
  return (
    <section id="home" className="relative overflow-hidden px-0 pt-8 sm:px-6 lg:px-0">
      <div className="absolute inset-x-0 top-0 h-[480px] bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/0 blur-3xl" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-8">
            <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-1 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-400/20">
              Trusted freelance marketplace for modern teams
            </span>
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find the Perfect Freelancer for Your Project
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-300">
                Workzen connects clients, freelancers, and hosts with beautiful workflows, secure payments, and confidence-building tools for every project.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="/login" className="button-glow inline-flex items-center justify-center rounded-full bg-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400">
                Hire a Freelancer
              </a>
              <a href="/login" className="button-glow inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-900/80 px-8 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">
                Find Work
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {['500+ projects', 'Top vetted talent', 'Secure escrow', 'Instant invoices'].map((stat) => (
                <div key={stat} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-soft">
                  <p className="text-sm text-slate-400">{stat}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Projects Marketplace */}
        <div className="mt-16 space-y-6">
          <div>
            <span className="inline-flex rounded-full bg-green-500/10 px-4 py-1 text-sm font-semibold text-green-200 ring-1 ring-green-400/20 mb-4">
              Available Opportunities
            </span>
            <h2 className="text-3xl font-semibold text-white">Featured Projects for Freelancers</h2>
            <p className="mt-2 text-slate-400">Browse and apply to exciting projects that match your skills</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Project 1 */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 hover:bg-slate-900 transition shadow-soft">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">Mobile App Development</h3>
                  <p className="text-sm text-slate-400 mt-1">React Native, Firebase</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full">
                  Intermediate
                </span>
              </div>
              <p className="text-slate-300 text-sm mb-4">Build a cross-platform mobile application with real-time notifications and payment integration.</p>
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <DollarSign size={16} className="text-green-400" />
                  <span className="text-white font-semibold">$5,000 - $8,000</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-blue-400" />
                  <span className="text-slate-300">24 applicants</span>
                </div>
              </div>
              <a href="/login" className="w-full inline-flex items-center justify-center rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                Apply Now
              </a>
            </div>

            {/* Project 2 */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 hover:bg-slate-900 transition shadow-soft">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">Website Redesign</h3>
                  <p className="text-sm text-slate-400 mt-1">Figma, HTML, CSS, JavaScript</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-400 bg-green-500/10 px-3 py-1 rounded-full">
                  Beginner
                </span>
              </div>
              <p className="text-slate-300 text-sm mb-4">Redesign an existing website with modern UI/UX principles and responsive design patterns.</p>
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <DollarSign size={16} className="text-green-400" />
                  <span className="text-white font-semibold">$2,000 - $4,000</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-blue-400" />
                  <span className="text-slate-300">12 applicants</span>
                </div>
              </div>
              <a href="/login" className="w-full inline-flex items-center justify-center rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                Apply Now
              </a>
            </div>

            {/* Project 3 */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 hover:bg-slate-900 transition shadow-soft">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">Content Writing</h3>
                  <p className="text-sm text-slate-400 mt-1">Blog Posts, SEO, Copywriting</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-400 bg-green-500/10 px-3 py-1 rounded-full">
                  Entry Level
                </span>
              </div>
              <p className="text-slate-300 text-sm mb-4">Write engaging blog posts and marketing copy for a tech startup. SEO optimization required.</p>
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <DollarSign size={16} className="text-green-400" />
                  <span className="text-white font-semibold">$500 - $1,500</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-blue-400" />
                  <span className="text-slate-300">8 applicants</span>
                </div>
              </div>
              <a href="/login" className="w-full inline-flex items-center justify-center rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
