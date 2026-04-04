import { useParams, useNavigate, Link } from 'react-router-dom';
import type { EventData } from '../types';

interface EventDetailProps {
  events: EventData[];
}

const categoryColors: Record<string, string> = {
  CONFERENCE: 'bg-blue-100 text-blue-700',
  COMEDY: 'bg-yellow-100 text-yellow-700',
  WORKSHOP: 'bg-purple-100 text-purple-700',
  FOOD: 'bg-orange-100 text-orange-700',
};

const EventDetail = ({ events }: EventDetailProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const selectedEvent = events.find((e) => e.id.toString() === id);

  if (!selectedEvent) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Event not found.
      </div>
    );
  }

  const handleCheckout = () => {
    navigate(`/checkout/${id}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors mb-8"
        >
          ← Back to Events
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <img
            src={selectedEvent.image}
            alt={selectedEvent.title}
            className="w-full h-72 object-cover"
          />

          <div className="p-8 md:p-12">
            <div className="flex flex-wrap gap-3 mb-4">
              <span
                className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                  categoryColors[selectedEvent.category] ?? 'bg-gray-100 text-gray-600'
                }`}
              >
                {selectedEvent.category}
              </span>
              <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {selectedEvent.date.month} {selectedEvent.date.day}
              </span>
              <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                📍 {selectedEvent.location}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              {selectedEvent.title}
            </h1>

            <p className="text-gray-500 text-base leading-relaxed mb-8">
              {selectedEvent.description ?? 'No description available for this event.'}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-gray-100 pt-8">
              <div>
                <p className="text-sm text-gray-400 font-medium mb-1">Price per ticket</p>
                <p className="text-3xl font-black text-indigo-600">
                  {selectedEvent.price === 'Free' ? 'Free' : selectedEvent.price}
                </p>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-2xl font-bold text-base transition-all shadow-lg shadow-indigo-200 hover:-translate-y-0.5"
              >
                Get Tickets →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
