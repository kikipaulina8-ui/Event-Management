import { Link } from 'react-router-dom';
import type { EventData } from '../App';

interface Props {
  event: EventData;
}

const EventGate: React.FC<Props> = ({ event }) => {
  return (
    <Link to={`/event/${event.id}`} className="block border p-4 rounded-xl shadow-sm hover:shadow-md transition-all">
      <img src={event.image} alt={event.title} className="w-full h-40 object-cover rounded-md" />
      <div className="mt-4">
        <p className="text-[10px] font-bold text-indigo-600 uppercase mb-1">{event.category}</p>
        <h3 className="text-lg font-bold text-gray-900 leading-tight">{event.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{event.location}</p>
        <p className="mt-2 font-bold text-gray-900">{event.price}</p>
      </div>
    </Link>
  );
};

export default EventGate;