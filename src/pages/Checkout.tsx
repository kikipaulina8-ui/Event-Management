import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { EventData } from '../types';

interface CheckoutProps {
  events: EventData[];
}

const Checkout = ({ events }: CheckoutProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [ticketQty, setTicketQty] = useState(1);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const selectedEvent = events.find((e) => e.id.toString() === id);

  if (!selectedEvent) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Event not found.
      </div>
    );
  }

  const numericPrice =
    selectedEvent.price === 'Free'
      ? 0
      : parseInt(selectedEvent.price.replace(/\D/g, ''), 10);

  const totalPrice = ticketQty * numericPrice;

  const handlePayment = () => {
    setSubmitted(true);
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">✓</span>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Order Submitted!</h2>
          <p className="text-gray-500">Your ticket for <strong>{selectedEvent.title}</strong> is being processed.</p>
          <p className="text-sm text-gray-400 mt-3">Redirecting you home...</p>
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

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <img
            src={selectedEvent.image}
            alt={selectedEvent.title}
            className="w-full h-44 object-cover"
          />

          <div className="p-8">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-1">{selectedEvent.title}</h2>
            <p className="text-sm text-gray-400 mb-6">📍 {selectedEvent.location}</p>

            <div className="space-y-5">
              <div className="flex items-center justify-between py-4 border-t border-b border-gray-100">
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Price per ticket</p>
                  <p className="text-xl font-black text-gray-900 mt-0.5">{selectedEvent.price}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setTicketQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-indigo-500 hover:text-indigo-600 font-bold transition-colors"
                  >
                    −
                  </button>
                  <span className="text-lg font-black w-6 text-center">{ticketQty}</span>
                  <button
                    onClick={() => setTicketQty((q) => q + 1)}
                    className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-indigo-500 hover:text-indigo-600 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-2xl p-5">
                <div className="flex justify-between items-center">
                  <p className="font-bold text-indigo-700">Total</p>
                  <p className="text-2xl font-black text-indigo-700">
                    {numericPrice === 0 ? 'Free' : `Rp ${totalPrice.toLocaleString('id-ID')}`}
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
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-black text-base transition-all shadow-lg shadow-indigo-200 hover:-translate-y-0.5"
              >
                Confirm & Pay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
