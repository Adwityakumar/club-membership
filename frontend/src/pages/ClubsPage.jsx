import React, { useEffect, useState, useContext } from "react";
import { getAllClubs, getUserClubRequests, joinClubRequests , getAllMembership} from "../api/authservice";
import { AuthContext } from "./AuthContext";
import ProtectedClubPage from "../components/ProtectedClubPage";
import Clubadmin from "../components/clubadmin";
// import { isAdmin, isClubAdmin } from "../utils/roleUtils";



const ClubList = () => {
  const [clubs, setClubs] = useState([]);
  const [requests, setRequests] = useState([]); // array of { club, status }
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, isAuthenticated, role } = useContext(AuthContext);



  // Fetch clubs - available for everyone (authenticated or not)
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await getAllClubs();
        console.log("Fetched clubs:", res.data.clubs);
        setClubs(res.data.clubs);
      } catch (err) {
        setError("Could not load clubs.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);


  // Fetch memberships - only when user is authenticated
  useEffect(() => {
    async function fetchMemberships() {
      if (!isAuthenticated) return; // Don't fetch if not authenticated
      
      try {
        const res = await getAllMembership();
        setMemberships(res.data.memberships || []);
        console.log("Fetched memberships:", res.data.memberships);
      } catch (err) {
        console.log("Error fetching memberships:", err);
        setError('Failed to load memberships.');
      }
    }
    fetchMemberships();
  }, [isAuthenticated]);



  // Fetch requests - only when user is authenticated
  useEffect(() => {
    const fetchRequests = async () => {
      if (!isAuthenticated) return;
      
      try {
        const reqRes = await getUserClubRequests();
        setRequests(reqRes.data.requests);
      } catch (err) {
        console.log("Error fetching requests:", err);
        setError("Could not load requests.");
      }
    };
    fetchRequests();
  }, [isAuthenticated]);


  // Helper: what's the request status for this club?
  function getRequestStatus(clubId) {
    const req = requests.find(
      r => r.club === clubId || (r.club && (r.club._id === clubId || r.club === clubId))
    );
    return req ? req.status : null;
  }


  // On clicking "Join"
  async function handleJoin(clubId) {
    if (!isAuthenticated) {
      alert("Please log in to join a club.");
      return;
    }

    try {
      const res = await joinClubRequests(clubId);
      const { club, status } = res.data.request;
      setRequests(prev => [...prev, { club, status }]);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        alert(err.response.data.error); // e.g., "Already requested and pending approval"
      } else {
        alert("Failed to send join request!");
      }
    }
  }



  if (loading) return <div className="text-center mt-8 text-lg font-medium">Loading...</div>;
  if (error) return <div className="text-center mt-8 text-red-500">{error}</div>;
  if (role === 'admin') {
    return <ProtectedClubPage />;
  }


  return (
    <div className="py-8 px-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-8 text-center">All Clubs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {clubs.map(club => {
          const status = getRequestStatus(club._id);
          const isClubAdmin = isAuthenticated && user && club.faculty_incharge_id.some(faculty => faculty._id === user._id);


          return (
            <div
              key={club._id}
              className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-start transition-transform hover:-translate-y-1"
            >


              {/* Optional: Add image if available */}
              <div className="flex justify-between w-full">
                <h3 className="text-xl font-semibold mb-2">{club.name}</h3>
                {isClubAdmin && (
                    <span className="flex items-center justify-center text-sm bg-indigo-500 text-white rounded px-2 py-1">
                      Admin
                    </span>
                  )}
              </div>
              <p className="text-gray-600 mb-4">{club.description}</p>
              <span className="text-sm text-gray-400 mb-2">
                Created: {new Date(club.creationDate).toLocaleDateString()}
              </span>
              
              {/* Only show status buttons if user is authenticated */}
              {isAuthenticated ? (
                <>
                  {status === "pending" && (
                    <button className="mt-auto bg-yellow-400 text-white px-4 py-2 rounded" disabled>
                      Pending
                    </button>
                  )}
                  {status === "approved" && (
                    <div className="flex items-center">
                      <button className="mt-auto bg-green-500 text-white px-4 py-2 rounded" disabled>
                        Approved
                      </button>
                      <span className="text-sm text-gray-400 ml-2">on: {memberships.find(m => {
                          const clubId = typeof m.club === 'object' ? m.club._id : m.club;
                          return String(clubId) === String(club._id);
                        })?.approvalDate ? new Date(memberships.find(m => {
                          const clubId = typeof m.club === 'object' ? m.club._id : m.club;
                          return String(clubId) === String(club._id);
                        })?.approvalDate).toLocaleDateString() : ''}
                      </span>
                    </div>
                  )}
                  {status === "rejected" && (
                    <button className="mt-auto bg-red-500 text-white px-4 py-2 rounded cursor-not-allowed" disabled>
                      Rejected
                    </button>
                  )}
                  {!status && (
                    <button
                      className="mt-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                      onClick={() => handleJoin(club._id)}
                    >
                      Join
                    </button>
                  )}
                </>
              ) : (
                <button
                  className="mt-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                  onClick={() => handleJoin(club._id)}
                >
                  Join
                </button>
              )}


            </div>
          );
        })}
      </div>
        <hr/>
        {role === 'club_admin' && <Clubadmin />}
    </div>
  );
};


export default ClubList;