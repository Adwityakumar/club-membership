import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../pages/AuthContext';
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-700 text-white p-4 flex flex-row items-center justify-between ">
      <Link to="/" className="font-bold text-2xl">ClubHub</Link>
      {isAuthenticated && (
        <>
          <span className="mr-4 font-bold text-lg">Hi, {user?.name}</span>
        </>
      )}
      <div className="flex flex-row items-center justify-center gap-4">
        <Link to="/clubs" className="hover:underline">Clubs</Link>
        <Link to="/events" className="hover:underline">Events</Link>
        <Link to="/announcements" className="hover:underline">Announcements</Link>
        {isAuthenticated && (
          <>
            <Link to="/memberships" className="hover:underline">Memberships</Link>
            <button className="bg-blue-700 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded" onClick={handleLogout}>Logout</button>
          </>
        )}
        {!isAuthenticated && (
          <Link to="/login" className="hover:underline">Login</Link>
        )}
      </div>
    </nav>
  );
}
