import React, { useEffect, useState } from 'react';

// Replace this with your actual API call
const fetchEvents = async () => {
  // Example static data; in a real app, use fetch/axios to get from backend
  return [
    {
      _id: '1',
      title: 'Robotics Workshop',
      club: 'Robotics Club',
      eventDate: '2025-09-23',
      location: 'Lab 3',
      description: 'Build and test your first robot!',
    },
    {
      _id: '2',
      title: 'Poetry Night',
      club: 'Literary Society',
      eventDate: '2025-09-30',
      location: 'Auditorium',
      description: 'Recite, listen, and enjoy poetry performances.',
    },
  ];
};

export default function EventsPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents().then(setEvents);
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-12 px-3">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Upcoming Events</h2>
      {events.length === 0 ? (
        <div className="bg-gray-100 text-gray-500 p-4 rounded shadow">No events right now.</div>
      ) : (
        <div className="flex flex-col gap-6">
          {events.map(event => (
            <div key={event._id} className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-blue-800">{event.title}</h3>
              <div className="mb-1 text-sm text-gray-600">
                <span className="font-semibold">Club:</span> {event.club}
                {' · '}
                <span className="font-semibold">Date:</span> {event.eventDate}
                {' · '}
                <span className="font-semibold">Location:</span> {event.location}
              </div>
              <p className="text-gray-700">{event.description}</p>
              {/* Add a registration button or link if user is logged in */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
