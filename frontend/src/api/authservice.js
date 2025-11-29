import axiosInstance from './axiosInstance';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getAllUsers = () => axiosInstance.get(`${API_URL}/users`);

export const registerUser = (data) => axiosInstance.post(`${API_URL}/users/register`, data);

export const loginUser = (data) => axiosInstance.post(`${API_URL}/users/login`, data);

export const getAllClubs = () => axiosInstance.get(`${API_URL}/clubs`);

export const createClub = (data) => axiosInstance.post(`${API_URL}/clubs/create`, data);

export const updateClub = (clubId, data) => axiosInstance.put(`${API_URL}/clubs/${clubId}/update`, data);

export const deleteClub = (clubId) => axiosInstance.delete(`${API_URL}/clubs/${clubId}/delete`,clubId);


export const getUserClubRequests = () => axiosInstance.get(`${API_URL}/users/clubRequests`);

export const joinClubRequests = (clubId) => axiosInstance.post(`${API_URL}/clubs/${clubId}/join`,clubId);

export const fetchMemberships = () => axiosInstance.get(`${API_URL}/users/memberships`);

export const getAllMembership = () => axiosInstance.get(`${API_URL}/memberships`);

export const getClubMembers = (clubId) => axiosInstance.get(`${API_URL}/clubs/${clubId}/memberships`,clubId);

export const updateMembership = (membershipId, decision) => axiosInstance.put(`${API_URL}/memberships/${membershipId}/${decision}`, membershipId, decision);