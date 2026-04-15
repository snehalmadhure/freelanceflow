import React, { useState } from 'react';
import Header from '../../components/Header';
import { CreditCard, DollarSign, TrendingDown } from 'lucide-react';

export default function ClientPayments() {
  const [payments] = useState([
    { id: 'PAY-001', project: 'Mobile App Development', freelancer: 'John Doe', amount: '$2,500', date: '2024-01-15', status: 'Completed', method: 'Credit Card' },
    { id: 'PAY-002', project: 'Website Redesign', freelancer: 'Jane Smith', amount: '$1,800', date: '2024-01-20', status: 'In Progress', method: 'Bank Transfer' },
    { id: 'PAY-003', project: 'API Development', freelancer: 'Mike Johnson', amount: '$3,200', date: '2024-01-25', status: 'Completed', method: 'Credit Card' },
  ]);

  const [paymentMethods] = useState([
    { id: 1, type: 'Credit Card', last4: '4242', expiry: '12/25', default: true },
    { id: 2, type: 'Bank Account', last4: '1234', expiry: '', default: false },
  ]);

  const stats = [
    { label: 'Total Spent', value: '$7,500', color: 'bg-red-100', textColor: 'text-red-600' },
    { label: 'This Month', value: '$3,200', color: 'bg-blue-100', textColor: 'text-blue-600' },
    { label: 'Pending Invoices', value: '$1,800', color: 'bg-yellow-100', textColor: 'text-yellow-600' },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Payments & Billing</h1>
            <p className="text-gray-600 mt-2">Manage your payments and payment methods</p>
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Payment History */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment History</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-blue-50 border-b-2 border-blue-100">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Project</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Freelancer</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Amount</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Date</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-100">
                    {payments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-blue-50 transition">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{payment.project}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{payment.freelancer}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{payment.amount}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{payment.date}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            payment.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Methods</h2>
              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <div key={method.id} className="border-2 border-blue-100 rounded-lg p-4 bg-blue-50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <CreditCard size={24} className="text-indigo-600" />
                        <div>
                          <p className="font-semibold text-gray-900">{method.type}</p>
                          <p className="text-sm text-gray-700">****{method.last4}</p>
                        </div>
                      </div>
                      {method.default && (
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded">Default</span>
                      )}
                    </div>
                  </div>
                ))}
                <button className="w-full mt-4 border-2 border-dashed border-indigo-300 bg-blue-50 text-indigo-600 hover:bg-indigo-50 py-3 rounded-lg transition font-medium">
                  + Add Payment Method
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
