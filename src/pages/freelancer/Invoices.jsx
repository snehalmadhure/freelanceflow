import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Header from '../../components/Header';
import { Download, Eye, Filter, Search, DollarSign } from 'lucide-react';

export default function FreelancerInvoices() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [invoices] = useState([
    { id: 'INV-001', project: 'Mobile App Development', amount: '$2,500', date: '2024-01-15', dueDate: '2024-02-15', status: 'Paid', client: 'Tech Startup Inc' },
    { id: 'INV-002', project: 'Website Redesign', amount: '$1,800', date: '2024-01-20', dueDate: '2024-02-20', status: 'Pending', client: 'Design Studio' },
    { id: 'INV-003', project: 'API Development', amount: '$3,200', date: '2024-01-25', dueDate: '2024-02-25', status: 'Paid', client: 'SaaS Company' },
    { id: 'INV-004', project: 'Database Optimization', amount: '$1,200', date: '2024-02-01', dueDate: '2024-03-01', status: 'Overdue', client: 'E-commerce Platform' },
  ]);

  const stats = [
    { label: 'Total Earned', value: '$8,700', color: 'bg-green-100', textColor: 'text-green-600' },
    { label: 'Pending Payment', value: '$1,800', color: 'bg-yellow-100', textColor: 'text-yellow-600' },
    { label: 'Overdue', value: '$1,200', color: 'bg-red-100', textColor: 'text-red-600' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Paid':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Invoices & Payments</h1>
            <p className="text-gray-600 mt-2">Track your earnings and manage invoices</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md p-6">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <DollarSign className={stat.textColor} size={24} />
                </div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Invoices Table */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Invoice History</h2>
              <button className="px-4 py-2 border-2 border-blue-100 rounded-lg bg-blue-50 text-black hover:bg-blue-100 flex items-center gap-2 transition font-medium">
                <Download size={18} />
                Export
              </button>
            </div>

            {/* Search & Filter */}
            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-3 text-indigo-400" />
                <input
                  type="text"
                  placeholder="Search invoices..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 border-blue-100 rounded-lg bg-blue-50 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <button className="px-4 py-2 border-2 border-blue-100 rounded-lg bg-blue-50 text-black hover:bg-blue-100 flex items-center gap-2 transition font-medium">
                <Filter size={18} />
                Filter
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50 border-b-2 border-blue-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Invoice ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Project</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Client</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Due Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100">
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-blue-50 transition">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{invoice.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{invoice.project}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{invoice.client}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">{invoice.amount}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{invoice.date}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{invoice.dueDate}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(invoice.status)}`}>
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-3">
                          <button className="text-indigo-600 hover:text-indigo-700">
                            <Eye size={18} />
                          </button>
                          <button className="text-indigo-600 hover:text-indigo-700">
                            <Download size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
