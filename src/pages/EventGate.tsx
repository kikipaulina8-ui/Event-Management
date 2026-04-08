import { Link } from 'react-router-dom';
import type { EventData } from '../types';

interface Props {
  event: EventData;
}

const EventGateCard = ({ event }: Props) => {
  const priceLabel =
    !event.eventPaid || Number(event.eventPrice) === 0
      ? 'Free'
      : `Rp ${Number(event.eventPrice).toLocaleString('id-ID')}`;

  return (
    <Link
      to={`/event/${event.id}`}
      className="block border p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
    >
      <img
        src={
          event.image ||
          'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
        }
        alt={event.name}
        className="w-full h-40 object-cover rounded-md"
      />
      <div className="mt-4">
        <p className="text-[10px] font-bold text-indigo-600 uppercase mb-1">
          {event.eventType}
        </p>
        <h3 className="text-lg font-bold text-gray-900 leading-tight">{event.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{event.location}</p>
        <p className="mt-2 font-bold text-gray-900">{priceLabel}</p>
      </div>
    </Link>
  );
};

export default EventGateCard;
