import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { CreditCard, ShieldCheck, CheckCircle2, Dumbbell, ArrowLeft } from 'lucide-react';
import Loading from './Loading';

const Payment = () => {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [fitnessClass, setFitnessClass] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  // Form mock values for Stripe simulation
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('123');

  useEffect(() => {
    const fetchClass = async () => {
      try {
        const res = await axios.get(`/api/classes/${classId}`);
        setFitnessClass(res.data);
      } catch (err) {
        toast.error('Failed to fetch class payment details');
        navigate('/classes');
      } finally {
        setLoading(false);
      }
    };
    fetchClass();
  }, [classId, navigate]);

  const handlePay = async (e) => {
    e.preventDefault();
    setProcessing(true);

    try {
      const paymentIntentId = `pi_stripe_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const res = await axios.post('/api/bookings/confirm', {
        classId,
        paymentIntentId
      });

      toast.success('Payment completed & class booked successfully!');
      navigate('/dashboard/booked');
    } catch (error) {
      const msg = error.response?.data?.message || 'Payment processing failed';
      toast.error(msg);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <Loading />;
  if (!fitnessClass) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Class Details
      </button>

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">
          Complete Stripe Checkout
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Secure, encrypted transaction powered by Stripe.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Order Summary */}
        <div className="md:col-span-5 rounded-3xl bg-slate-900 text-white p-8 space-y-6 shadow-xl border border-slate-800">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <Dumbbell className="w-6 h-6 text-rose-500" />
            <h3 className="text-lg font-bold font-outfit">Order Summary</h3>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">Selected Session</span>
              <p className="text-base font-bold text-white mt-0.5">{fitnessClass.title}</p>
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">Assigned Trainer</span>
              <p className="font-semibold text-slate-200">{fitnessClass.trainerName}</p>
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">Schedule</span>
              <p className="font-semibold text-slate-200">{fitnessClass.schedule}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
            <span className="text-slate-300 font-bold">Total Amount Due</span>
            <span className="text-3xl font-black text-rose-400 font-outfit">${fitnessClass.price}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 pt-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Instant booking confirmation added to dashboard</span>
          </div>
        </div>

        {/* Stripe Form Card */}
        <div className="md:col-span-7 rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-outfit flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-rose-500" /> Payment Details
            </h3>
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-500">Stripe Test Mode</span>
          </div>

          <form onSubmit={handlePay} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Card Number</label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-rose-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Expiry Date</label>
                <input
                  type="text"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-rose-500"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">CVC</label>
                <input
                  type="text"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-rose-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white font-extrabold text-base shadow-xl shadow-rose-600/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {processing ? (
                <span>Processing Stripe Payment...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Pay ${fitnessClass.price} & Complete Booking</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Payment;
