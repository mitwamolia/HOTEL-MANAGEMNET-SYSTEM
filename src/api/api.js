import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

export const getRooms = () => axios.get(`${API}/rooms`);
export const addRoom = (data) => axios.post(`${API}/rooms`, data);
export const updateRoom = (id, data) => axios.put(`${API}/room`, data);
export const deleteRoom = (number) => axios.delete(`${API}/room`, { data: { number } });
