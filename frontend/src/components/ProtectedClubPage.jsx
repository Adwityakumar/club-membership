import React, { useEffect, useState } from 'react';
import { getAllClubs, createClub, updateClub, deleteClub, getAllUsers } from '../api/authservice';

const initialFormState = {
    club_id: "",
    name: "",
    description: "",
    faculty_incharge_id: [],
};

const ProtectedClubPage = () => {
    const [users, setUsers] = useState([]);
    const [clubs, setClubs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [formOpen, setFormOpen] = useState(false);
    const [currentClub, setCurrentClub] = useState(null);
    const [form, setForm] = useState(initialFormState);

    useEffect(() => {
        const fetchClubs = async () => {
            setLoading(true);
            try {
                const res = await getAllClubs();
                setClubs(res.data.clubs || []);
                setError('');
            } catch {
                setError('Failed to load club data.');
            } finally {
                setLoading(false);
            }
        };
        fetchClubs();
    }, []);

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

    // Refresh clubs list
    const refreshClubs = async () => {
        setLoading(true);
        try {
            const res = await getAllClubs();
            setClubs(res.data.clubs || []);
            setError('');
        } catch {
            setError('Failed to load club data.');
        } finally {
            setLoading(false);
        }
    };

    // Show form for edit/create
    const openCreateForm = () => {
        setIsEditing(false);
        setCurrentClub(null);
        setForm(initialFormState);
        setFormOpen(true);
        setError('');
    };
    const handleEditClub = (club) => {
        setIsEditing(true);
        setCurrentClub(club);
        setForm({
            club_id: club.club_id,
            name: club.name,
            description: club.description,
            faculty_incharge_id: club.faculty_incharge_id?.map(fid => typeof fid === 'object' ? fid._id : fid) || [],
        });
        setFormOpen(true);
    };

    const handleDeleteClub = async (clubId) => {
        if (!window.confirm('Are you sure you want to delete this club?')) return;
        try {
            await deleteClub(clubId);
            setClubs(current => current.filter(c => c._id !== clubId));
            setError('');
        } catch (err) {
            console.log("Delete club error:", err);
            setError('Failed to delete club.');
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (form.faculty_incharge_id.length === 0) {
            setError('At least one faculty in charge must be selected.');
            return;
        }
        try {
            if (isEditing && currentClub) {
                const res = await updateClub(currentClub._id, form);
                await refreshClubs();
                // const updatedClub = res.data.club;
                // setClubs(cs => cs.map(c => c._id === currentClub._id ? updatedClub : c));

            } else {
                const res = await createClub(form);
                await refreshClubs();
                // setClubs(cs => [...cs, res.data.club]);  
            }
            setIsEditing(false);
            setCurrentClub(null);
            setForm(initialFormState);
            setFormOpen(false);
            setError('');
        } catch (err) {
            setError('Failed to save club.');
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setCurrentClub(null);
        setForm(initialFormState);
        setFormOpen(false);
        setError('');
    };

    const handleFacultyChange = (e) => {
        const selected = [...e.target.selectedOptions].map(opt => opt.value);
        setForm(f => ({ ...f, faculty_incharge_id: selected }));
    };

    return (
        <div className="max-w-3xl mx-auto mt-12 px-4">
            <h2 className="text-2xl font-bold mb-6 text-blue-700">Admin: Manage Clubs</h2>
            {error && (
                <div className="bg-red-100 text-red-700 p-4 rounded shadow mb-4">{error}</div>
            )}

            {!formOpen && (
                <button
                    className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition mb-8"
                    onClick={openCreateForm}
                >
                    + Create New Club
                </button>
            )}

            {/* Collapsible/Expandable Form */}
            <div
                className={`overflow-hidden transition-all duration-300 ${formOpen ? "max-h-[800px] opacity-100 py-4" : "max-h-0 opacity-0 p-0"} bg-gray-100 rounded shadow mb-6`}
                style={{ transitionProperty: 'all' }}
            >
                {formOpen && (
                    <form
                        onSubmit={handleFormSubmit}
                        className="flex flex-col gap-4 px-6"
                    >
                        <label className="flex flex-col font-semibold">
                            Unique Club ID
                            <input
                                type="text"
                                required
                                placeholder="Unique Club ID"
                                name="club_id"
                                className="border px-2 py-2 rounded mt-1"
                                value={form.club_id}
                                onChange={e => setForm(f => ({ ...f, club_id: e.target.value }))}
                                disabled={isEditing}
                            />
                        </label>
                        <label className="flex flex-col font-semibold">
                            Club Name
                            <input
                                type="text"
                                required
                                placeholder="Club Name"
                                className="border px-2 py-2 rounded mt-1"
                                value={form.name}
                                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                            />
                        </label>
                        <label className="flex flex-col font-semibold">
                            Club Description
                            <input
                                type="text"
                                required
                                placeholder="Club Description"
                                className="border px-2 py-2 rounded mt-1"
                                value={form.description}
                                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                            />
                        </label>
                        <label className="flex flex-col font-semibold relative">
                            Faculty in Charge
                            <select
                                required
                                multiple
                                value={form.faculty_incharge_id}
                                onChange={handleFacultyChange}
                                className="border px-2 py-2 rounded mt-1 bg-white focus:ring-2 focus:ring-blue-200"
                                style={{ minHeight: 64 }}
                            >
                                {users.map(user => (
                                    <option key={user._id} value={user._id}>
                                        {user.name} ({user.email})
                                    </option>
                                ))}
                            </select>
                            <span className="text-xs text-gray-500 mt-1">
                                Hold <kbd>Ctrl</kbd> to select multiple faculty.
                            </span>
                        </label>
                        <div className="flex gap-3 mt-2">
                            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                                {isEditing ? "Update" : "Create"}
                            </button>
                            <button type="button" onClick={handleCancel} className="text-gray-500 hover:text-red-500">
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>

            {/* List of clubs */}
            {loading ? (
                <div className="text-gray-500">Loading clubs...</div>
            ) : clubs.length === 0 ? (
                <div className="bg-gray-100 text-gray-500 p-4 rounded shadow">No clubs found.</div>
            ) : (
                <div>
                    <ul>
                        {clubs.map(club => (
                            <li key={club._id} className="bg-white mb-4 shadow rounded flex flex-col md:flex-row md:items-center justify-between p-4">
                                <div>
                                    <span className="text-lg font-bold">{club.name}</span><br />
                                    <span className="text-gray-700">{club.description}</span>
                                    <div className="text-sm text-gray-500 mt-1 ">
                                        Faculty in charge:
                                        {
                                            Array.isArray(club.faculty_incharge_id) && club.faculty_incharge_id.length > 0 ? (
                                                <span className="ml-2">
                                                    {club.faculty_incharge_id
                                                        .filter(Boolean)
                                                        .map((faculty, idx) => {
                                                            // console.log("Faculty for club", club.name, "idx", idx, ":", faculty);
                                                            return (
                                                                <span key={faculty?._id || faculty}>
                                                                    {faculty && typeof faculty === "object" && faculty.name
                                                                        ? faculty.name
                                                                        : faculty
                                                                    }
                                                                    {idx < club.faculty_incharge_id.length - 1 && ", "}
                                                                </span>
                                                            );
                                                        })
                                                    }
                                                </span>
                                            ) : <span>None</span>
                                        }

                                    </div>

                                </div>
                                <div className="mt-2 md:mt-0 flex gap-2">
                                    <button
                                        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                                        onClick={() => handleEditClub(club)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                        onClick={() => handleDeleteClub(club._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default ProtectedClubPage;
