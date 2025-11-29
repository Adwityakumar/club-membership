import { useEffect, useState, useContext } from 'react';
import { fetchMemberships } from '../api/authservice';
import ProtectedMembershipPage from '../components/ProtectedMembershipPage';
import { AuthContext } from './AuthContext';
import Membershipadmin from '../components/membershipadmin';



export default function MembershipsPage() {
  const [memberships, setMemberships] = useState([]);
  // const { role } = useContext(AuthContext);
  const { role } = useContext(AuthContext);
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await fetchMemberships();
        // Always set memberships as an array
        const membershipsArray = (data.data && Array.isArray(data.data.userMemberships))
          ? data.data.userMemberships
          : [];
        setMemberships(membershipsArray);
      } catch (err) {
        setError("Could not load memberships.");
        setMemberships([]); // Always fallback to array on error
      }
    }
    fetchData();
  }, []);
  console.log("User Role in MembershipsPage:", role);
  if (role === 'admin') {
    return <ProtectedMembershipPage />;
  }
  
  return (
    <div className="max-w-2xl mx-auto mt-12 px-3">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Your Club Memberships</h2>
      {memberships.length === 0 ? (
        <div className="bg-gray-100 text-gray-500 p-4 rounded shadow">You are not a member of any clubs.</div>
      ) : (
        <ul className="space-y-4">
          {memberships.map((m) => (
            <li key={m._id} className="bg-white rounded shadow p-4 flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-blue-800">{m.club.name}</span>
              <span className={`inline-block rounded px-3 py-1 text-sm font-semibold ml-auto mt-2 sm:mt-0
                  ${m.status === 'approved' ? 'bg-green-100 text-green-700'
                  : m.status === 'pending' ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700'}`}>
                {m.status.charAt(0).toUpperCase() + m.status.slice(1)}{m.joinDate ? ` · Joined ${m.joinDate}` : ''}
              </span>
            </li>
          ))}
        </ul>
      )}
      <div>
        {console.log("Rendering MembershipsPage with role:", role)}
        {role === 'club_admin' && <Membershipadmin />}
      </div>

    </div>
  );

}
