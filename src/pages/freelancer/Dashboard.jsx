import React, { useState } from 'react';
import Header from '../../components/Header';
import { useProjects } from '../../context/ProjectContext';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle, Clock, Send, DollarSign, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FreelancerDashboard() {
  const { projects, startProject, submitWork, declineProjectOffer } = useProjects();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('applications');

  // Filter projects relative to this freelancer
  // 1. Applications sent
  const appliedProjects = projects.filter(p => p.applications?.some(a => a.freelancerId === user.id));
  
  // 2. Assigned / Working 
  const activeProjects = projects.filter(p => p.assignedTo === user.id && ['Assigned', 'In_Progress'].includes(p.status));
  
  // 3. Completed / Paid
  const pastProjects = projects.filter(p => p.assignedTo === user.id && ['Completed', 'Paid'].includes(p.status));

  const handleStartWork = (projectId) => {
    startProject(projectId);
  };

  const handleSubmitWork = (projectId) => {
    if(window.confirm("Submit work to the client for review and payment?")) {
      submitWork(projectId);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Freelancer Dashboard</h1>
              <p className="text-gray-600 mt-1">Track your applications, active tasks, and payments.</p>
            </div>
            <button onClick={() => navigate('/marketplace')} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-md transition flex items-center gap-2">
              <Briefcase size={20} /> Browse Jobs
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="flex border-b border-gray-100">
                   <button onClick={() => setActiveTab('applications')} className={`flex-1 py-4 text-center font-semibold transition ${activeTab === 'applications' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:bg-gray-50'}`}>Sent Applications</button>
                   <button onClick={() => setActiveTab('active')} className={`flex-1 py-4 text-center font-semibold transition ${activeTab === 'active' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:bg-gray-50'}`}>Active Work</button>
                   <button onClick={() => setActiveTab('completed')} className={`flex-1 py-4 text-center font-semibold transition ${activeTab === 'completed' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:bg-gray-50'}`}>Earnings history</button>
                </div>

                <div className="p-6 h-[600px] overflow-y-auto">
                  {/* TAB 1: Applications */}
                  {activeTab === 'applications' && (
                    appliedProjects.length === 0 ? (
                      <div className="text-center py-20"><p className="text-gray-500">No applications sent. Go browse the marketplace.</p></div>
                    ) : (
                      <div className="space-y-4">
                        {appliedProjects.map((p) => {
                          const myApp = p.applications.find(a => a.freelancerId === user.id);
                          return (
                            <div key={p.id} className="border border-gray-200 p-5 rounded-xl">
                              <div className="flex justify-between">
                                <h3 className="font-bold text-gray-900">{p.title}</h3>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                  myApp.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                  myApp.status === 'accepted' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>{myApp.status}</span>
                              </div>
                              <p className="text-gray-500 text-sm mt-1 mb-4">Budget: ${p.budget}</p>
                              <div className="bg-gray-50 p-3 rounded text-sm text-gray-600 italic border border-gray-200">
                                Your pitch: "{myApp.coverLetter}"
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )
                  )}

                  {/* TAB 2: Active Work */}
                  {activeTab === 'active' && (
                    activeProjects.length === 0 ? (
                      <div className="text-center py-20"><p className="text-gray-500">You don't have any assigned work right now.</p></div>
                    ) : (
                      <div className="space-y-4">
                        {activeProjects.map((p) => (
                           <div key={p.id} className="border border-indigo-200 bg-indigo-50/30 p-5 rounded-xl">
                             <div className="flex justify-between items-start mb-2">
                               <h3 className="font-bold text-indigo-900 text-lg">{p.title}</h3>
                               <span className="font-bold text-green-700 bg-green-100 px-3 py-1 rounded-lg">${p.budget}</span>
                             </div>
                             <p className="text-sm text-gray-600 mb-6">{p.description}</p>
                             
                             <div className="flex border-t border-indigo-100 pt-4 mt-auto items-center justify-between">
                               {p.status === 'Assigned' && (
                                 <>
                                  <p className="text-sm text-indigo-800 font-medium">You were hired!</p>
                                  <div className="flex gap-2">
                                    <button onClick={() => {if(window.confirm("Decline this project offer?")) declineProjectOffer(p.id)}} className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium transition text-sm">Decline Offer</button>
                                    <button onClick={() => handleStartWork(p.id)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium transition text-sm">Accept & Start Work</button>
                                  </div>
                                 </>
                               )}
                               {p.status === 'In_Progress' && (
                                 <>
                                  <p className="text-sm text-amber-600 font-medium flex items-center gap-2"><Clock size={16}/> Work in progress</p>
                                  <button onClick={() => handleSubmitWork(p.id)} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-medium transition flex items-center gap-2 text-sm"><Send size={16}/> Submit Final Work</button>
                                 </>
                               )}
                             </div>
                           </div>
                        ))}
                      </div>
                    )
                  )}

                  {/* TAB 3: Completed Earnings */}
                  {activeTab === 'completed' && (
                    pastProjects.length === 0 ? (
                      <div className="text-center py-20"><p className="text-gray-500">No completed jobs yet.</p></div>
                    ) : (
                      <div className="space-y-4">
                        {pastProjects.map(p => (
                          <div key={p.id} className="border border-gray-200 p-5 rounded-xl flex justify-between items-center">
                            <div>
                               <h3 className="font-bold text-gray-900">{p.title}</h3>
                               <p className="text-sm text-gray-500 mt-1">For: {p.postedBy}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-xl text-gray-900 mb-1">${p.budget}</p>
                              {p.paymentStatus === 'Pending' ? (
                                <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded font-bold uppercase">Payment Pending</span>
                              ) : (
                                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-bold uppercase flex items-center gap-1"><CheckCircle size={12}/> Paid</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
               <div className="bg-gray-900 rounded-2xl shadow-md p-6 text-white text-center border-b-4 border-indigo-500">
                 <h3 className="text-gray-400 font-medium mb-1">Total Earned</h3>
                 <div className="text-4xl font-extrabold flex items-center justify-center mb-6">
                   <DollarSign size={36} className="text-indigo-400"/>
                   {pastProjects.filter(p => p.paymentStatus === 'Paid').reduce((s, p) => s + parseInt(p.budget), 0).toLocaleString()}
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4 text-left border-t border-gray-800 pt-6">
                    <div>
                      <p className="text-gray-500 text-xs uppercase mb-1">Active Jobs</p>
                      <p className="text-xl font-bold">{activeProjects.length}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase mb-1">Pending Pay</p>
                      <p className="text-xl font-bold text-amber-400">${pastProjects.filter(p => p.paymentStatus === 'Pending').reduce((s, p) => s + parseInt(p.budget), 0)}</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
