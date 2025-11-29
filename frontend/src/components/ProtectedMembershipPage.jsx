import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { getAllMembership, getAllClubs , updateMembership} from '../api/authservice';

const ProtectedMembershipPage = () => {
  const [clubs, setClubs] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch all clubs once
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await getAllClubs();
        setClubs(res.data.clubs || []);
        // console.log("Fetched clubs:", res.data.clubs);
        setError('');
      } catch (err) {
        setError('Failed to load club data.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Fetch all memberships once
  useEffect(() => {
    async function fetchMemberships() {
      try {
        const res = await getAllMembership();
        setMemberships(res.data.memberships || []);
        console.log("Fetched memberships:", res.data.memberships);
        setError('');
      } catch (err) {
        setError('Failed to load memberships.');
      }
    }
    fetchMemberships();
  }, []);

  // Approve/Reject handlers
  const handleDecision = async (membershipId, decision) => {
    try {
      await updateMembership(membershipId, decision);
      // Optimistically update memberships in state
      setMemberships(prevMemberships =>
        prevMemberships.map(m =>
          m._id === membershipId ? { ...m, status: decision } : m
        )
      );
      setError('');
    } catch (err) {
      setError('Failed to update membership.');
    }
  };

  // Loading state: cover both data loads
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto mt-12 px-4">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-12 px-4">
      <h2 className="text-2xl font-bold mb-6 text-blue-700">Admin: Manage Memberships</h2>
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded shadow mb-4">{error}</div>
      )}
      {clubs.length === 0 ? (
        <div className="bg-gray-100 text-gray-500 p-4 rounded shadow">No clubs found.</div>
      ) : (
        clubs.map(club => {
          
          const clubMemberships = memberships.filter(m => {
            if (!m.club) return false;
            const clubId = typeof m.club === 'object' ? m.club._id : m.club;
            return String(clubId) === String(club._id);
          });


          return (
            <div key={club._id} className="mb-6 bg-white p-4 rounded shadow">
              <h3 className="text-lg font-bold text-blue-600 mb-2">{club.name}</h3>
              {clubMemberships.length > 0 ? (
                <ul>
                  {clubMemberships.map(m => (
                    <li key={m._id} className="flex items-center justify-between mb-3 border-b pb-2">
                      <span className="font-semibold text-gray-700">{m.user?.name || "Unknown User"}</span>
                      <div>
                        <span className={`px-2 py-1 rounded text-sm mx-2
                          ${m.status === 'pending' ? 'bg-yellow-200 text-yellow-800'
                            : m.status === 'approved' ? 'bg-green-200 text-green-800'
                              : 'bg-red-200 text-red-800'}`}>
                          {m.status}
                        </span>
                        {m.status === 'pending' && (
                          <>
                            <button
                              className="ml-2 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                              onClick={() => handleDecision(m._id, 'approved')}
                            >
                              Approve
                            </button>
                            <button
                              className="ml-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                              onClick={() => handleDecision(m._id, 'rejected')}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-gray-400">No membership requests for this club.</div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default ProtectedMembershipPage;
