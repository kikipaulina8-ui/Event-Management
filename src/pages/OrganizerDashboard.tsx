import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, TrendingUp, Users, Wallet, CheckCircle, XCircle, LayoutDashboard } from 'lucide-react';
import type { Transaction, Attendee } from '../types';

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 1, customerName: 'Budi Santoso', eventName: 'Tech Innovators 2024', amount: 500000, status: 'Waiting' },
  { id: 2, customerName: 'Siti Aminah', eventName: 'Stand Up Comedy Nite', amount: 150000, status: 'Waiting' },
];

const INITIAL_ATTENDEES: Attendee[] = [
  { id: 1, name: 'Andi Wijaya', event: 'Tech Innovators 2024', tickets: 1 },
  { id: 2, name: 'Rina Maria', event: 'Stand Up Comedy Nite', tickets: 2 },
];

const OrganizerDashboard = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const attendees: Attendee[] = INITIAL_ATTENDEES;

  const handleStatus = (id: number, newStatus: 'Done' | 'Rejected') => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)),
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-slate-900 pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-white">
            <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
              <LayoutDashboard size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Organizer Dashboard</h1>
              <p className="text-slate-400 font-medium mt-1">Manage your events, sales, and attendees</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/create-event')}
            className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:-translate-y-0.5"
          >
            <Plus size={20} />
            Create New Event
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
              <Wallet size={28} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Revenue</p>
              <h2 className="text-2xl font-black text-slate-800 mt-1">Rp 12.500.000</h2>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Users size={28} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Attendees</p>
              <h2 className="text-2xl font-black text-slate-800 mt-1">342 People</h2>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <TrendingUp size={28} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Active Events</p>
              <h2 className="text-2xl font-black text-slate-800 mt-1">4 Events</h2>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-10">
          <div className="px-8 py-6 border-b border-slate-100">
            <h3 className="text-lg font-black text-slate-800">Transaction Management</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-8 py-4">Customer</th>
                  <th className="px-8 py-4">Event</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5 font-bold text-slate-800">{t.customerName}</td>
                    <td className="px-8 py-5 text-slate-600 font-medium">{t.eventName}</td>
                    <td className="px-8 py-5 text-slate-800 font-bold">
                      Rp {t.amount.toLocaleString('id-ID')}
                    </td>
                    <td className="px-8 py-5">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                          t.status === 'Waiting'
                            ? 'bg-amber-100 text-amber-700'
                            : t.status === 'Done'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      {t.status === 'Waiting' ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleStatus(t.id, 'Done')}
                            className="flex items-center gap-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 px-3 py-1.5 rounded-lg font-bold text-xs transition-colors"
                          >
                            <CheckCircle size={14} /> Accept
                          </button>
                          <button
                            onClick={() => handleStatus(t.id, 'Rejected')}
                            className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg font-bold text-xs transition-colors"
                          >
                            <XCircle size={14} /> Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-sm font-medium italic">Resolved</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-100">
            <h3 className="text-lg font-black text-slate-800">Attendee List</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-8 py-4">Attendee</th>
                  <th className="px-8 py-4">Event</th>
                  <th className="px-8 py-4">Tickets</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attendees.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5 font-bold text-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-xs">
                          {a.name.charAt(0)}
                        </div>
                        {a.name}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-slate-600 font-medium">{a.event}</td>
                    <td className="px-8 py-5 text-slate-800 font-bold">
                      <span className="bg-slate-100 px-3 py-1 rounded-lg">{a.tickets} Ticket(s)</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
