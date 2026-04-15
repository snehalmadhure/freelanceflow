import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { useDatabase } from '../../context/DatabaseContext';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function InvoicesPage() {
  const { invoices, projects, clients, freelancers } = useDatabase();
  const [invoiceList, setInvoiceList] = useState([]);
  const [projectList, setProjectList] = useState([]);
  const [clientList, setClientList] = useState([]);
  const [freelancerList, setFreelancerList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    project_id: '',
    client_id: '',
    freelancer_id: '',
    total_amount: '',
    invoice_date: '',
    due_date: '',
    status: 'pending',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [invData, projData, cData, fData] = await Promise.all([
        invoices.list(),
        projects.list(),
        clients.list(),
        freelancers.list()
      ]);
      setInvoiceList(invData || []);
      setProjectList(projData || []);
      setClientList(cData || []);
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
        client_id: parseInt(formData.client_id),
        freelancer_id: parseInt(formData.freelancer_id),
        total_amount: parseFloat(formData.total_amount),
      };
      if (editingId) {
        await invoices.update(editingId, data);
      } else {
        await invoices.create(data);
      }
      handleCancel();
      await loadData();
    } catch (err) {
      setError('Failed to save invoice');
      console.error(err);
    }
  };

  const handleEdit = (inv) => {
    setFormData({
        ...inv,
        invoice_date: inv.invoice_date ? new Date(inv.invoice_date).toISOString().split('T')[0] : '',
        due_date: inv.due_date ? new Date(inv.due_date).toISOString().split('T')[0] : ''
    });
    setEditingId(inv.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await invoices.delete(id);
      await loadData();
    } catch (err) {
      setError('Failed to delete invoice');
    }
  };

  const handleCancel = () => {
    setFormData({ project_id: '', client_id: '', freelancer_id: '', total_amount: '', invoice_date: '', due_date: '', status: 'pending' });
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
              <h1 className="text-4xl font-bold text-gray-900">Invoices</h1>
              <p className="text-gray-600 mt-2">Manage project invoices</p>
            </div>
            <button onClick={() => setShowForm(!showForm)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition">
              <Plus size={20} /> Add Invoice
            </button>
          </div>

          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">{error}</div>}

          {showForm && (
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{editingId ? 'Edit Invoice' : 'Add New Invoice'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select name="project_id" value={formData.project_id} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">Select Project</option>
                    {projectList.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                  <select name="client_id" value={formData.client_id} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">Select Client</option>
                    {clientList.map(c => <option key={c.id} value={c.id}>{c.company_name || c.email}</option>)}
                  </select>
                  <select name="freelancer_id" value={formData.freelancer_id} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">Select Freelancer</option>
                    {freelancerList.map(f => <option key={f.id} value={f.id}>{f.full_name || f.email}</option>)}
                  </select>
                  <input type="number" step="0.01" name="total_amount" placeholder="Total Amount" value={formData.total_amount} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg" />
                  <input type="date" name="invoice_date" value={formData.invoice_date} onChange={handleInputChange} required className="px-4 py-2 border border-gray-300 rounded-lg" title="Invoice Date" />
                  <input type="date" name="due_date" value={formData.due_date} onChange={handleInputChange} className="px-4 py-2 border border-gray-300 rounded-lg" title="Due Date" />
                  <select name="status" value={formData.status} onChange={handleInputChange} className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="pending">Pending</option>
                    <option value="sent">Sent</option>
                    <option value="approved">Approved</option>
                  </select>
                </div>
                <div className="flex gap-4">
                  <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg">{editingId ? 'Update' : 'Create'}</button>
                  <button type="button" onClick={handleCancel} className="bg-gray-300 hover:bg-gray-400 text-gray-900 px-6 py-2 rounded-lg">Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {loading ? <div className="p-6 text-center text-gray-600">Loading...</div> : invoiceList.length === 0 ? <div className="p-6 text-center text-gray-600">No invoices found</div> : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">ID</th>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Project</th>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Amount</th>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-3 text-left font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {invoiceList.map((inv) => (
                      <tr key={inv.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 font-medium text-gray-900">#{inv.id}</td>
                        <td className="px-6 py-4 text-gray-700">{projectList.find(p => p.id === inv.project_id)?.title || 'Unknown'}</td>
                        <td className="px-6 py-4 font-bold text-gray-900">${inv.total_amount}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${inv.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{inv.status}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button onClick={() => handleEdit(inv)} className="text-blue-600 hover:text-blue-700"><Edit2 size={18} /></button>
                            <button onClick={() => handleDelete(inv.id)} className="text-red-600 hover:text-red-700"><Trash2 size={18} /></button>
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
