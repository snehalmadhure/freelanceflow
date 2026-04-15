import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { useDatabase } from '../../context/DatabaseContext';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function TimeLogsPage() {
  const { timeLogs, projects, freelancers } = useDatabase();
  const [logList, setLogList] = useState([]);
  const [projectList, setProjectList] = useState([]);
  const [freelancerList, setFreelancerList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    project_id: '',
    freelancer_id: '',
    hours: '',
    description: '',
    log_date: '',
    status: 'pending',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [logData, projData, fData] = await Promise.all([
        timeLogs.list(),
        projects.list(),
        freelancers.list()
      ]);
      setLogList(logData || []);
      setProjectList(projData || []);
      setFreelancerList(fData || []);
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      const data = {
        ...formData,
        project_id: parseInt(formData.project_id),
        freelancer_id: parseInt(formData.freelancer_id),
        hours: parseFloat(formData.hours),
      };
      if (editingId) {
        await timeLogs.update(editingId, data);
      } else {
        await timeLogs.create(data);
      }
      setFormData({ project_id: '', freelancer_id: '', hours: '', description: '', log_date: '', status: 'pending' });
      setEditingId(null);
      setShowForm(false);
      await loadData();
    } catch (err) {
      setError('Failed to save time log');
      console.error(err);
    }
  };

  const handleEdit = (log) => {
    setFormData({
        ...log,
        log_date: log.log_date ? new Date(log.log_date).toISOString().split('T')[0] : ''
    });
    setEditingId(log.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await timeLogs.delete(id);
      await loadData();
    } catch (err) {
      setError('Failed to delete time log');
    }
  };

  const handleCancel = () => {
    setFormData({ project_id: '', freelancer_id: '', hours: '', description: '', log_date: '', status: 'pending' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Time Logs</h1>
              <p className="text-gray-600 mt-2">Manage work hour logs</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >
              <Plus size={20} />
              Add Log
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {showForm && (
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingId ? 'Edit Time Log' : 'Add New Time Log'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select name="project_id" value={formData.project_id} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">Select Project</option>
                    {projectList.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                  <select name="freelancer_id" value={formData.freelancer_id} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">Select Freelancer</option>
                    {freelancerList.map(f => <option key={f.id} value={f.id}>{f.full_name || f.email}</option>)}
                  </select>
                  <input type="number" step="0.1" name="hours" placeholder="Hours" value={formData.hours} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg" />
                  <input type="date" name="log_date" value={formData.log_date} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg" />
                  <select name="status" value={formData.status} onChange={handleInputChange} className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <textarea name="description" placeholder="Work Description" value={formData.description} onChange={handleInputChange} rows="3" className="w-full px-4 py-2 border border-gray-300 rounded-lg"></textarea>
                <div className="flex gap-4">
                  <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg">{editingId ? 'Update' : 'Create'}</button>
                  <button type="button" onClick={handleCancel} className="bg-gray-300 hover:bg-gray-400 text-gray-900 px-6 py-2 rounded-lg">Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {loading ? (
              <div className="p-6 text-center text-gray-600">Loading...</div>
            ) : logList.length === 0 ? (
              <div className="p-6 text-center text-gray-600">No time logs found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Date</th>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Project</th>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Hours</th>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {logList.map((log) => (
                      <tr key={log.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 font-medium text-gray-900">{log.log_date}</td>
                        <td className="px-6 py-4 text-gray-700">{projectList.find(p => p.id === log.project_id)?.title || 'Unknown'}</td>
                        <td className="px-6 py-4 text-gray-700">{log.hours}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${log.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {log.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button onClick={() => handleEdit(log)} className="text-blue-600 hover:text-blue-700"><Edit2 size={18} /></button>
                            <button onClick={() => handleDelete(log.id)} className="text-red-600 hover:text-red-700"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
