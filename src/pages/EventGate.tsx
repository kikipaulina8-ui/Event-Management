import React from "react";

interface Event {
  id: number;
  title: string;
  location: string;
  price: number;
  image?: string;
}

interface Props {
  event: Event;
}

const EventGate: React.FC<Props> = ({ event }) => {
  return (

    <div className="border rounded-xl overflow-hidden shadow-sm">

      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-4">

        <h3 className="text-lg font-semibold">
          {event.title}
        </h3>

        <p className="text-gray-500">
          {event.location}
        </p>

        <p className="text-blue-600 font-semibold mt-2">
          IDR {event.price.toLocaleString()}
        </p>

      </div>

    </div>

  );
};

export default EventGate;