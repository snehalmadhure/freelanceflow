import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { useDatabase } from '../../context/DatabaseContext';
import { Plus, Edit2, Trash2, BarChart3 } from 'lucide-react';

export default function AdminDashboard() {
  const { clients, freelancers, projects, invoices, payments } = useDatabase();
  const [stats, setStats] = useState({
    totalClients: 0,
    totalFreelancers: 0,
    totalProjects: 0,
    totalRevenue: 0,
  });
  const [recentProjects, setRecentProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const [clientData, freelancerData, projectData, invoiceData, paymentData] = await Promise.all([
        clients.list(),
        freelancers.list(),
        projects.list(),
        invoices.list(),
        payments.list(),
      ]);

      const totalRevenue = paymentData?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0;

      setStats({
        totalClients: clientData?.length || 0,
        totalFreelancers: freelancerData?.length || 0,
        totalProjects: projectData?.length || 0,
        totalRevenue,
      });

      setRecentProjects((projectData || []).slice(0, 5));
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, label, value }) => (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-600">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <Icon className="text-indigo-600 opacity-10" size={48} />
      </div>
    </div>
  );

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Track your freelance marketplace metrics</p>
          </div>

          {/* Stats Grid */}
          {loading ? (
            <div className="text-center text-gray-600 py-12">Loading...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  icon={BarChart3}
                  label="Total Clients"
                  value={stats.totalClients}
                />
                <StatCard
                  icon={BarChart3}
                  label="Total Freelancers"
                  value={stats.totalFreelancers}
                />
                <StatCard
                  icon={BarChart3}
                  label="Total Projects"
                  value={stats.totalProjects}
                />
                <StatCard
                  icon={BarChart3}
                  label="Total Revenue"
                  value={`$${stats.totalRevenue.toFixed(2)}`}
                />
              </div>

              {/* Quick Navigation */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Clients', href: '/admin/clients', color: 'bg-blue-500' },
                  { label: 'Freelancers', href: '/admin/freelancers', color: 'bg-purple-500' },
                  { label: 'Projects', href: '/admin/projects', color: 'bg-green-500' },
                  { label: 'Tasks', href: '/admin/tasks', color: 'bg-indigo-500' },
                  { label: 'Time Logs', href: '/admin/timelogs', color: 'bg-teal-500' },
                  { label: 'Invoices', href: '/admin/invoices', color: 'bg-yellow-500' },
                  { label: 'Payments', href: '/admin/payments', color: 'bg-orange-500' },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className={`${item.color} text-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition transform hover:scale-105`}
                  >
                    <p className="font-semibold">{item.label}</p>
                  </a>
                ))}
              </div>

              {/* Recent Projects */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Projects</h2>
                {recentProjects.length === 0 ? (
                  <p className="text-gray-600">No projects yet</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-3 text-left font-semibold text-gray-900">Title</th>
                          <th className="px-6 py-3 text-left font-semibold text-gray-900">Budget</th>
                          <th className="px-6 py-3 text-left font-semibold text-gray-900">Status</th>
                          <th className="px-6 py-3 text-left font-semibold text-gray-900">Created</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {recentProjects.map((project) => (
                          <tr key={project.id} className="hover:bg-gray-50 transition">
                            <td className="px-6 py-4 font-medium text-gray-900">{project.title}</td>
                            <td className="px-6 py-4 text-gray-700">${project.budget || '0'}</td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                project.status === 'completed' ? 'bg-green-100 text-green-800' :
                                project.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {project.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                              {new Date(project.created_at).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
}
