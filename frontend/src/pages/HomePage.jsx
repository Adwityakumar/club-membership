import React , { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from './AuthContext';


export default function HomePage() {
  // Dummy announcement; in real app, fetch from backend
  const announcement = {
    title: "Annual Club Fair",
    message: "All students are invited! Explore and join clubs at the Annual Fair on Sept 20 in the Main Hall."
  };
  const { user, isAuthenticated } = useContext(AuthContext);

  return (
    <div className="flex flex-col items-center mt-12 px-2">
      {/* Announcement banner */}
      <div className="w-full max-w-2xl mb-6">
        <div className="bg-yellow-100 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded shadow">
          <strong>{announcement.title}: </strong>
          {announcement.message}
        </div>
      </div>
      {/* Welcome */}
      <h1 className="text-4xl font-bold mb-4 text-blue-800">Welcome to the Institute Club Portal</h1>
      <p className="text-lg text-gray-700 mb-8 max-w-xl text-center">
        Discover, join, and manage clubs. Register for events and stay updated with announcements!
      </p>
      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        <Link to="/clubs" className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition group text-center">
          <div className="text-blue-500 text-3xl mb-2 group-hover:text-blue-700">🎓</div>
          <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-700">Explore Clubs</h2>
          <p className="text-gray-600">Browse all institute clubs and discover their activities.</p>
        </Link>
        <Link to="/events" className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition group text-center">
          <div className="text-blue-500 text-3xl mb-2 group-hover:text-blue-700">📅</div>
          <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-700">Upcoming Events</h2>
          <p className="text-gray-600">Register and participate in workshops, fests, and talks.</p>
        </Link>
        <Link to="/announcements" className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition group text-center">
          <div className="text-blue-500 text-3xl mb-2 group-hover:text-blue-700">📢</div>
          <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-700">Latest Announcements</h2>
          <p className="text-gray-600">Stay updated on club news and institute notices.</p>
        </Link>
      </div>

      {/* Optionally: call to action at the bottom */}

      {!isAuthenticated && (
        <>
          <div className="mt-12 text-center">
            <span className="text-lg text-gray-700">
              New here?{" "}
            </span>
            <Link to="/register" className="inline-block bg-blue-700 text-white px-4 py-2 rounded font-semibold hover:bg-blue-800">
              Register Now
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
