import React, { useState } from 'react';
import Header from '../components/Header';
import { useProjects } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import { Search, DollarSign, Users, Briefcase, X, FileText } from 'lucide-react';

export default function Marketplace() {
  const { projects, applyToProject } = useProjects();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  // Application Modal state
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applyError, setApplyError] = useState('');
  const [applySuccess, setApplySuccess] = useState(false);

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  // Show all projects that are Open or Assigned/Completed but we filter to show mostly Open
  let filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || project.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortBy === 'newest') {
    filteredProjects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortBy === 'budget-high') {
    filteredProjects.sort((a, b) => b.budget - a.budget);
  } else if (sortBy === 'budget-low') {
    filteredProjects.sort((a, b) => a.budget - b.budget);
  } else if (sortBy === 'most-bids') {
    filteredProjects.sort((a, b) => (b.applications?.length || 0) - (a.applications?.length || 0));
  }

  const handleApplyClick = (project) => {
    setSelectedProject(project);
    setShowApplyModal(true);
    setCoverLetter('');
    setApplyError('');
    setApplySuccess(false);
  };

  const submitApplication = () => {
    if (!coverLetter.trim()) {
      setApplyError('Please explain why you should be hired.');
      return;
    }
    applyToProject(selectedProject.id, user, coverLetter);
    setApplySuccess(true);
    setTimeout(() => {
      setShowApplyModal(false);
      setApplySuccess(false);
    }, 1500);
  };

  // Helper to check if current user already applied
  const hasApplied = (project) => {
    if (!user || user.role !== 'freelancer') return false;
    return project.applications?.some(app => app.freelancerId === user.id);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-indigo-50 to-white pt-6 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Project Marketplace</h1>
            <p className="text-gray-600 mt-2 text-lg">Browse all posted projects from clients and apply</p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 flex items-center gap-4">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600"><Briefcase size={24} /></div>
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Projects</p>
                <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 flex items-center gap-4">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center text-green-600"><DollarSign size={24} /></div>
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Budget</p>
                <p className="text-2xl font-bold text-gray-900">${projects.reduce((s, p) => s + parseInt(p.budget || 0), 0).toLocaleString()}</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 flex items-center gap-4">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center text-purple-600"><Users size={24} /></div>
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Applicants</p>
                <p className="text-2xl font-bold text-gray-900">{projects.reduce((s, p) => s + (p.applications?.length || 0), 0)}</p>
              </div>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <Search size={18} className="absolute left-3 top-3 text-gray-400" />
              <input type="text" placeholder="Search projects by keyword..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" />
            </div>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white">
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white">
              <option value="newest">Newest First</option>
              <option value="budget-high">Budget: High to Low</option>
              <option value="budget-low">Budget: Low to High</option>
              <option value="most-bids">Most Applications</option>
            </select>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-sm">
              <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-900">No projects found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your filters to see more results.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProjects.map((project) => {
                const applied = hasApplied(project);
                const isOpen = project.status === 'Open';

                return (
                  <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition flex flex-col p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg leading-tight">{project.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">by {project.postedBy}</p>
                      </div>
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-100">
                        {project.category}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mb-6 flex-1">{project.description}</p>

                    <div className="space-y-3 mb-6 pb-6 border-b border-gray-100 text-sm">
                      <div className="flex justify-between"><span className="text-gray-500">Status:</span><span className={`font-semibold ${isOpen ? 'text-green-600' : 'text-amber-600'}`}>{project.status}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Budget:</span><span className="font-bold text-gray-900">${project.budget}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Duration:</span><span className="text-gray-900 font-medium">{project.duration}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Applicants:</span><span className="text-gray-900 font-medium">{project.applications?.length || 0}</span></div>
                    </div>

                    <div className="mb-6">
                      <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide font-semibold">Required Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {project.skills?.split(',').map((skill, idx) => (
                          <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md border border-gray-200">
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <span className="text-xs text-gray-400">Posted {project.postedDate}</span>
                      
                      {user?.role === 'freelancer' && (
                        isOpen ? (
                          !applied ? (
                            <button 
                              onClick={() => handleApplyClick(project)} 
                              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-sm transition"
                            >
                              Apply Now
                            </button>
                          ) : (
                            <span className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold border border-green-200 flex items-center gap-1">
                              ✓ Applied
                            </span>
                          )
                        ) : (
                          <span className="text-gray-500 text-sm font-medium italic">Project {project.status}</span>
                        )
                      )}
                      
                      {user?.role === 'client' && (
                        <button className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold underline underline-offset-4">
                          View details
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Apply Modal */}
      {showApplyModal && selectedProject && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <FileText className="text-indigo-600" /> Apply to Project
              </h3>
              <button onClick={() => setShowApplyModal(false)} className="text-gray-400 hover:bg-gray-100 hover:text-gray-700 p-2 rounded-full transition">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6 bg-indigo-50 border border-indigo-100 rounded-lg p-4">
                <p className="text-sm text-indigo-800 font-semibold mb-1">Applying for:</p>
                <p className="text-md font-bold text-gray-900">{selectedProject.title}</p>
                <div className="flex justify-between mt-2 text-sm text-indigo-700">
                  <span>Budget: ${selectedProject.budget}</span>
                  <span>{selectedProject.duration}</span>
                </div>
              </div>

              {applySuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Application Submitted!</h4>
                  <p className="text-gray-600">The client will review your application soon.</p>
                </div>
              ) : (
                <>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Why should you be hired? (Cover Letter)
                  </label>
                  <textarea
                    rows={6}
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Highlight your relevant skills, past experience, and how you plan to tackle this project..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none mb-2"
                  ></textarea>
                  {applyError && <p className="text-red-500 text-sm mb-4">{applyError}</p>}
                  
                  <div className="mt-6 flex justify-end gap-3">
                    <button onClick={() => setShowApplyModal(false)} className="px-5 py-2.5 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition">
                      Cancel
                    </button>
                    <button onClick={submitApplication} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-md transition disabled:opacity-50">
                      Submit Application
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
