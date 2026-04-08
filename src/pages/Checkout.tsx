import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { EventData } from '../types';
import api from '../api/axiosClient';

interface CheckoutProps {
  events: EventData[];
}

const Checkout = ({ events }: CheckoutProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [ticketQty, setTicketQty] = useState(1);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedEvent = events.find((e) => e.id.toString() === id);

  if (!selectedEvent) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Event not found.
      </div>
    );
  }

  const numericPrice = Number(selectedEvent.eventPrice) || 0;
  const totalPrice = ticketQty * numericPrice;

  const handlePayment = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Create order
      const orderRes = await api.post('/order/create', {
        event_id: selectedEvent.id,
        use_points: false,
      });

      const envelope = orderRes.data as { data?: { id?: number } };
      const orderId = envelope?.data?.id;
      if (orderId == null) {
        throw new Error('Invalid order response from server');
      }

      // 2. Pay order (confirmation)
      await api.post(`/order/${orderId}/pay`);

      setSubmitted(true);
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (err: unknown) {
      console.error('Payment failed:', err);
      const e = err as { response?: { data?: { meta?: { message?: string }; message?: string } } };
      const msg =
        e.response?.data?.meta?.message ||
        e.response?.data?.message ||
        'Transaction failed. Please try again.';
      setError(typeof msg === 'string' ? msg : 'Transaction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 transition-all animate-bounce">
            <span className="text-4xl">✓</span>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Order Submitted!</h2>
          <p className="text-gray-500">Your ticket for <strong>{selectedEvent.name}</strong> is being processed.</p>
          <p className="text-sm text-gray-400 mt-3 font-medium">Redirecting you home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-xl mx-auto">
        <Link
          to={`/event/${id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors mb-8"
        >
          ← Back to Event
        </Link>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6 flex items-center gap-3 animate-shake">
            <span className="text-xl">⚠️</span>
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <img
            src={selectedEvent.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'}
            alt={selectedEvent.name}
            className="w-full h-44 object-cover"
          />

          <div className="p-8">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-1">{selectedEvent.name}</h2>
            <p className="text-sm text-gray-400 mb-6">📍 {selectedEvent.location}</p>

            <div className="space-y-5">
              <div className="flex items-center justify-between py-4 border-t border-b border-gray-100">
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Price per ticket</p>
                  <p className="text-xl font-black text-gray-900 mt-0.5">
                    {selectedEvent.eventPaid ? `Rp ${numericPrice.toLocaleString('id-ID')}` : 'Free'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setTicketQty((q) => Math.max(1, q - 1))}
                    disabled={loading}
                    className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-indigo-500 hover:text-indigo-600 font-bold transition-colors disabled:opacity-50"
                  >
                    −
                  </button>
                  <span className="text-lg font-black w-6 text-center">{ticketQty}</span>
                  <button
                    onClick={() => setTicketQty((q) => q + 1)}
                    disabled={loading}
                    className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-indigo-500 hover:text-indigo-600 font-bold transition-colors disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-2xl p-5">
                <div className="flex justify-between items-center">
                  <p className="font-bold text-indigo-700">Total</p>
                  <p className="text-2xl font-black text-indigo-700">
                    {!selectedEvent.eventPaid ? 'Free' : `Rp ${totalPrice.toLocaleString('id-ID')}`}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Payment Proof (optional)
                </label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-indigo-400 transition-colors">
                  {paymentProof ? (
                    <p className="text-sm font-medium text-indigo-600">{paymentProof.name}</p>
                  ) : (
                    <>
                      <p className="text-gray-400 text-sm mb-2">Upload transfer receipt</p>
                      <label className="cursor-pointer text-xs font-bold text-indigo-600 hover:underline">
                        Browse file
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          className="hidden"
                          onChange={(e) => setPaymentProof(e.target.files?.[0] ?? null)}
                        />
                      </label>
                    </>
                  )}
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading}
                className={`w-full py-4 rounded-2xl font-black text-base transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 ${
                  loading 
                    ? 'bg-indigo-400 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5'
                } text-white`}
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Processing...
                  </>
                ) : (
                  'Confirm & Pay Now →'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
