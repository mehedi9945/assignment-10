import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CreditCard } from 'lucide-react';
import Loading from '../Loading';

const AdminTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await axios.get('/api/bookings/transactions');
        setTransactions(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Transactions Audit Log</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Read-only data log of all Stripe payments processed across the platform.</p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {transactions.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <CreditCard className="w-12 h-12 mx-auto opacity-40 mb-3" />
            <h3 className="text-lg font-bold">No transactions recorded yet</h3>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-extrabold tracking-wider border-b border-slate-100 dark:border-slate-800">
                  <th className="py-4 px-6">Transaction ID</th>
                  <th className="py-4 px-6">User Email</th>
                  <th className="py-4 px-6">Class Program</th>
                  <th className="py-4 px-6">Amount</th>
                  <th className="py-4 px-6 text-right">Date & Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {transactions.map((t) => (
                  <tr key={t._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6 font-mono text-xs font-bold text-slate-700 dark:text-slate-300">{t.transactionId}</td>
                    <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white">{t.userEmail}</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400 text-xs">{t.classTitle}</td>
                    <td className="py-4 px-6 font-black text-rose-600 dark:text-rose-400">${t.price}</td>
                    <td className="py-4 px-6 text-right text-slate-500 text-xs">
                      {new Date(t.bookedAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTransactions;
