import React from 'react';

export default function AnnouncementsPage() {
  // Fetch and display announcements here
  return (
    <div className="max-w-2xl mx-auto mt-12">
      <h2 className="text-3xl font-bold mb-4 text-blue-700">Announcements</h2>
      {/* Example Announcement */}
      <div className="bg-yellow-100 rounded px-4 py-2 mb-2 shadow">
        No new announcements.
      </div>
    </div>
  );
}
