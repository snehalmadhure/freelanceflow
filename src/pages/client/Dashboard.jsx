import React, { useState } from 'react';
import Header from '../../components/Header';
import { useProjects } from '../../context/ProjectContext';
import { useAuth } from '../../context/AuthContext';
import { Plus, CheckCircle, Clock, ChevronRight, User, DollarSign, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ClientDashboard() {
  const { projects, selectApplicant, payForProject } = useProjects();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Filter projects created by this client (or all if mock data doesn't have clientId tied perfectly)
  const myProjects = projects.filter(p => !p.clientId || p.clientId === user?.id || p.postedBy === user?.company_name || p.postedBy === 'Demo Client');

  const [activeTab, setActiveTab] = useState('active');

  const handleSelectApplicant = (projectId, applicationId) => {
    if (window.confirm("Are you sure you want to hire this freelancer?")) {
      selectApplicant(projectId, applicationId);
    }
  };

  const handlePay = (projectId) => {
    if (window.confirm("Process payment for this completed project?")) {
      payForProject(projectId);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Client Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your projects and applicants</p>
            </div>
            <button 
              onClick={() => navigate('/client/post-project')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-md transition flex items-center gap-2"
            >
              <Plus size={20} />
              Post New Project
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="flex border-b border-gray-100">
                  <button onClick={() => setActiveTab('active')} className={`flex-1 py-4 text-center font-semibold transition ${activeTab === 'active' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:bg-gray-50'}`}>Active Projects</button>
                  <button onClick={() => setActiveTab('review')} className={`flex-1 py-4 text-center font-semibold transition ${activeTab === 'review' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:bg-gray-50'}`}>Review Applicants</button>
                  <button onClick={() => setActiveTab('completed')} className={`flex-1 py-4 text-center font-semibold transition ${activeTab === 'completed' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:bg-gray-50'}`}>Completed</button>
                </div>

                <div className="p-6">
                  {myProjects.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-gray-500">You haven't posted any projects yet.</p>
                      <button onClick={() => navigate('/client/post-project')} className="mt-4 text-indigo-600 font-semibold hover:underline">Post a project now</button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {myProjects.map((project) => {
                        const hasApplicants = Array.isArray(project.applications) && project.applications.length > 0;
                        const pendingApps = project.applications?.filter(a => a.status === 'pending') || [];

                        // Filtering logic based on tabs
                        if (activeTab === 'active' && !['Open', 'Assigned', 'In_Progress'].includes(project.status)) return null;
                        if (activeTab === 'review' && (project.status !== 'Open' || pendingApps.length === 0)) return null;
                        if (activeTab === 'completed' && !['Completed', 'Paid'].includes(project.status)) return null;

                        return (
                          <div key={project.id} className="border border-gray-200 rounded-xl p-6 bg-white hover:border-indigo-200 transition">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                  <span className="flex items-center gap-1"><Clock size={16} /> Posted {project.postedDate}</span>
                                  <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded font-medium">${project.budget}</span>
                                  <span className={`px-2 py-0.5 rounded font-medium ${
                                    project.status === 'Open' ? 'bg-green-100 text-green-700' :
                                    project.status === 'Paid' ? 'bg-indigo-100 text-indigo-700' :
                                    'bg-amber-100 text-amber-700'
                                  }`}>{project.status}</span>
                                </div>
                              </div>
                            </div>
                            
                            {/* Applicant Review Section */}
                            {project.status === 'Open' && pendingApps.length > 0 && activeTab === 'review' && (
                              <div className="mt-6 border-t border-gray-100 pt-6">
                                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 flex items-center gap-2"><User size={16} className="text-indigo-600"/> Needs Review: {pendingApps.length} Applicants</h4>
                                <div className="space-y-4">
                                  {pendingApps.map(app => (
                                    <div key={app.id} className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                                      <div className="flex justify-between items-center mb-3">
                                        <p className="font-bold text-gray-900">{app.freelancerName}</p>
                                        <button 
                                          onClick={() => handleSelectApplicant(project.id, app.id)}
                                          className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
                                        >
                                          Hire Freelancer
                                        </button>
                                      </div>
                                      <div className="text-sm text-gray-600 bg-white p-3 rounded border border-gray-100 italic">
                                        "{app.coverLetter}"
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Assigned State (Waiting for freelancer or working) */}
                            {['Assigned', 'In_Progress'].includes(project.status) && activeTab === 'active' && (
                              <div className="mt-6 border-t border-gray-100 pt-4">
                                <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4">
                                  <p className="text-sm text-indigo-900">
                                    <span className="font-bold">Hired:</span> {project.assignedFreelancerName}
                                  </p>
                                  <p className="text-xs text-indigo-700 mt-1">
                                    {project.status === 'Assigned' 
                                      ? "Offer sent. Waiting for freelancer to accept and start working." 
                                      : "Freelancer has accepted and is currently working on your project."}
                                  </p>
                                </div>
                              </div>
                            )}

                            {/* Completed Project Payment Action */}
                            {project.status === 'Completed' && (
                              <div className="mt-4 border-t border-gray-100 pt-4">
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex justify-between items-center">
                                  <div>
                                    <h4 className="font-bold text-green-900 flex items-center gap-2"><CheckCircle size={18}/> Work Submitted</h4>
                                    <p className="text-sm text-green-800 mt-1">Review the work and release the payment to {project.assignedFreelancerName}.</p>
                                  </div>
                                  <button onClick={() => handlePay(project.id)} className="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2 rounded-lg transition flex items-center gap-1 shadow-sm">
                                    <DollarSign size={18} /> Pay Now
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              <div className="bg-indigo-600 rounded-2xl shadow-md p-6 text-white">
                <h3 className="text-xl font-bold mb-2">Quick Stats</h3>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-indigo-700 p-4 rounded-xl">
                    <p className="text-indigo-200 text-sm">Active</p>
                    <p className="text-3xl font-bold">{myProjects.filter(p => p.status === 'Open' || p.status === 'Assigned' || p.status === 'In_Progress').length}</p>
                  </div>
                  <div className="bg-indigo-700 p-4 rounded-xl">
                    <p className="text-indigo-200 text-sm">Completed</p>
                    <p className="text-3xl font-bold">{myProjects.filter(p => p.status === 'Completed' || p.status === 'Paid').length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Recent Payments</h3>
                <div className="space-y-4">
                  {myProjects.filter(p => p.status === 'Paid').length === 0 ? (
                    <p className="text-gray-500 text-sm">No recent payments.</p>
                  ) : (
                    myProjects.filter(p => p.status === 'Paid').map(p => (
                      <div key={p.id} className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{p.title}</p>
                          <p className="text-xs text-gray-500">Paid to {p.assignedFreelancerName}</p>
                        </div>
                        <span className="font-bold text-green-600">${p.budget}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
