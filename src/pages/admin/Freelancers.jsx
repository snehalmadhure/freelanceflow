import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { useDatabase } from '../../context/DatabaseContext';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function FreelancersPage() {
  const { freelancers } = useDatabase();
  const [freelancerList, setFreelancerList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    bio: '',
    hourly_rate: '',
    skills: '',
  });

  useEffect(() => {
    loadFreelancers();
  }, []);

  const loadFreelancers = async () => {
    try {
      setLoading(true);
      const data = await freelancers.list();
      setFreelancerList(data || []);
    } catch (err) {
      setError('Failed to load freelancers');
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
        hourly_rate: parseFloat(formData.hourly_rate) || 0,
      };
      if (editingId) {
        await freelancers.update(editingId, data);
      } else {
        await freelancers.create(data);
      }
      setFormData({ full_name: '', email: '', phone: '', bio: '', hourly_rate: '', skills: '' });
      setEditingId(null);
      setShowForm(false);
      await loadFreelancers();
    } catch (err) {
      setError('Failed to save freelancer');
      console.error(err);
    }
  };

  const handleEdit = (freelancer) => {
    setFormData(freelancer);
    setEditingId(freelancer.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      setError(null);
      await freelancers.delete(id);
      await loadFreelancers();
    } catch (err) {
      setError('Failed to delete freelancer');
      console.error(err);
    }
  };

  const handleCancel = () => {
    setFormData({ full_name: '', email: '', phone: '', bio: '', hourly_rate: '', skills: '' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Freelancers</h1>
              <p className="text-gray-600 mt-2">Manage all freelancers in the system</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >
              <Plus size={20} />
              Add Freelancer
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Form */}
          {showForm && (
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingId ? 'Edit Freelancer' : 'Add New Freelancer'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="full_name"
                    placeholder="Full Name"
                    value={formData.full_name}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="number"
                    name="hourly_rate"
                    placeholder="Hourly Rate ($)"
                    value={formData.hourly_rate}
                    onChange={handleInputChange}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <input
                  type="text"
                  name="skills"
                  placeholder="Skills (comma separated)"
                  value={formData.skills}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
                <textarea
                  name="bio"
                  placeholder="Bio/Description"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                ></textarea>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition"
                  >
                    {editingId ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-900 px-6 py-2 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Table */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {loading ? (
              <div className="p-6 text-center text-gray-600">Loading...</div>
            ) : freelancerList.length === 0 ? (
              <div className="p-6 text-center text-gray-600">No freelancers found. Create one to get started.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Rate/hr</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Skills</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Rating</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {freelancerList.map((freelancer) => (
                      <tr key={freelancer.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{freelancer.full_name}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{freelancer.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">${freelancer.hourly_rate || '0'}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{freelancer.skills || '-'}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">⭐ {freelancer.rating || '0'}</td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(freelancer)}
                              className="text-blue-600 hover:text-blue-700"
                              title="Edit"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => handleDelete(freelancer.id)}
                              className="text-red-600 hover:text-red-700"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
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
