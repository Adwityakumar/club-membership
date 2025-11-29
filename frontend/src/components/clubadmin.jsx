import React, { useContext, useEffect, useState } from "react";
import { getAllClubs, updateClub, deleteClub, getClubMembers } from "../api/authservice";
import { AuthContext } from "../pages/AuthContext";

const initialEditState = {
    name: "",
    description: "",
    faculty_incharge_id: [],
};

const Clubadmin = () => {
    const { user } = useContext(AuthContext);
    const [clubs, setClubs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [members, setMembers] = useState([]);
    const [viewingMembersClubId, setViewingMembersClubId] = useState(null);

    // For edit operation
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState(initialEditState);
    const [editClubId, setEditClubId] = useState(null);

    // Fetch only clubs where user is a faculty in charge
    const fetchClubs = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await getAllClubs();
            const allClubs = res.data.clubs || [];
            // Only clubs where user is in faculty_incharge_id
            const adminClubs = allClubs.filter(club =>
                Array.isArray(club.faculty_incharge_id) &&
                club.faculty_incharge_id.some(
                    fac =>
                        (typeof fac === "string" && fac === user._id)
                        || (typeof fac === "object" && fac._id === user._id)
                )
            );
            setClubs(adminClubs);
        } catch (err) {
            setError("Failed to fetch your clubs.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await getAllUsers();
                setUsers(res.data.users || []);
            } catch {
                setError('Failed to load user data.');
            }
        };
        fetchUsers();
    }, []);

    useEffect(() => {
        fetchClubs();
        // eslint-disable-next-line
    }, [user._id]);

    // Get club members when viewing members for a club
    const fetchMembers = async (clubId) => {
        setLoading(true);
        setError("");
        try {
            const res = await getClubMembers(clubId);
            console.log("Fetched members for club:", res.data.memberships);
            setMembers(res.data.memberships || []);
            setViewingMembersClubId(clubId);
        } catch (err) {
            setError("Failed to fetch members.");
        } finally {
            setLoading(false);
        }
    };

    // Edit operation handlers
    const openEditForm = (club) => {
        setIsEditing(true);
        setEditForm({
            name: club.name,
            description: club.description,
            faculty_incharge_id: (club.faculty_incharge_id || []).map(fac =>
                typeof fac === "object" ? fac._id : fac
            ),
        });
        setEditClubId(club._id);
        setError("");
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditForm(f => ({ ...f, [name]: value }));
    };

    const handleEditFacultyChange = (e) => {
        const selected = [...e.target.selectedOptions].map(opt => opt.value);
        setEditForm(f => ({ ...f, faculty_incharge_id: selected }));
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        if (!editForm.name || !editForm.description || editForm.faculty_incharge_id.length === 0) {
            setError("All fields required.");
            return;
        }
        setLoading(true);
        try {
            await updateClub(editClubId, editForm);
            setIsEditing(false);
            setEditForm(initialEditState);
            setEditClubId(null);
            await fetchClubs();
        } catch (err) {
            setError("Failed to update club.");
        } finally {
            setLoading(false);
        }
    };

    const handleEditCancel = () => {
        setIsEditing(false);
        setEditForm(initialEditState);
        setEditClubId(null);
        setError("");
    };

    // Delete operation
    const handleDeleteClub = async (id) => {
        if (!window.confirm("Are you sure you want to delete this club?")) return;
        setLoading(true);
        try {
            await deleteClub(id);
            await fetchClubs();
            setError("");
        } catch (err) {
            setError("Failed to delete club.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="max-w-3xl mx-auto mt-8 px-4">
            <h2 className="text-2xl font-semibold mb-6 text-indigo-700 text-center">Manage Your Clubs</h2>
            {error && <div className="bg-red-100 text-red-700 px-4 py-2 mb-4 rounded">{error}</div>}
            {loading && <div className="text-gray-600 mb-4">Loading...</div>}

            {isEditing ? (
                <form onSubmit={handleEditSubmit} className="bg-gray-100 rounded p-6 mb-6">
                    <h3 className="font-semibold text-lg mb-2">Edit Club</h3>
                    <div className="mb-4">
                        <label className="block font-semibold">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={editForm.name}
                            onChange={handleEditChange}
                            required
                            className="border px-2 py-1 rounded mt-1 w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block font-semibold">Description</label>
                        <input
                            type="text"
                            name="description"
                            value={editForm.description}
                            onChange={handleEditChange}
                            required
                            className="border px-2 py-1 rounded mt-1 w-full"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block font-semibold">Faculty in charge (keep your name)</label>
                        <select
                            multiple
                            required
                            value={editForm.faculty_incharge_id}
                            onChange={handleEditFacultyChange}
                            className="border px-2 py-1 rounded mt-1 w-full"
                        >
                            {/* Only allow the logged in user for now; expand as needed */}
                            <option value={user._id}>{user.name}</option>
                        </select>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                            Update
                        </button>
                        <button type="button" onClick={handleEditCancel} className="text-gray-600 hover:text-red-500">
                            Cancel
                        </button>
                    </div>
                </form>
            ) : null}

            {clubs.length === 0 ? (
                <div className="bg-gray-100 text-gray-500 p-4 rounded">You are not admin of any club.</div>
            ) : (
                clubs.map(club => {

                    // console.log("Rendering club:", club);
                    // const member = members.filter(m => {
                    //     if (!m.club) return false;
                    //     const clubId = typeof m.club === 'object' ? m.club._id : m.club;
                    //     return String(clubId) === String(club._id);
                    // });

                    // console.log("Members for this club:", member);

                    return (
                        <ul key={club._id} className="bg-white mb-6 rounded shadow p-4">
                            <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                                <div>
                                    <span className="font-bold text-lg">{club.name}</span>
                                    <div className="text-gray-600">{club.description}</div>
                                    <div className="text-sm text-gray-400">
                                        Club ID: {club.club_id}
                                    </div>
                                </div>
                                <div className="flex gap-2 mt-2 md:mt-0">
                                    <button
                                        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-800"
                                        onClick={() => openEditForm(club)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700"
                                        onClick={() => handleDeleteClub(club._id)}
                                    >
                                        Delete
                                    </button>
                                    <button
                                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                        onClick={() => fetchMembers(club._id)}
                                    >
                                        {viewingMembersClubId === club._id ? "Hide Members" : "Show Members"}
                                    </button>
                                </div>
                            </div>
                            {/* Member list */}
                            {viewingMembersClubId === club._id && (
                                <div className="mt-4 bg-gray-50 rounded p-4">
                                    <h4 className="font-semibold text-base mb-1">Members</h4>
                                    {members.length === 0 ? (
                                        <div className="text-gray-500">No members found for this club.</div>
                                    ) : (
                                        <ul>

                                            {members.map(m => (
                                                // <li  className="border-b border-gray-200 py-1 text-gray-700">
                                                //     {m.name} ({m.email})
                                                // </li>
                                                <span key={m._id} className="font-semibold text-gray-700">
                                                {m.user?.name || "Unknown User"}
                                                {m.user?.email ? ` (${m.user.email})` : ''}
                                            </span>
                                            ))}
                                            
                                        </ul>
                                    )}
                                </div>
                            )}
                        </ul>
                    )
                })
            )}
        </div>
    );
};

export default Clubadmin;
