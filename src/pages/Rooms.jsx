import React, { useEffect, useState } from "react";
import { getRooms, deleteRoom } from "../api/api";
import RoomForm from "../components/RoomForm";
import { toast } from "react-toastify";
import DeleteConfirmation from "../components/DeleteConfirmation";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [deleteRoomId, setDeleteRoomId] = useState(null); // store room number to delete
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const loadRooms = async () => {
    try {
      setLoading(true);
      const res = await getRooms();
      setRooms(res.data || []);
    } catch {
      toast.error("Failed to load rooms");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  // Show confirmation modal
  const handleDeleteClick = (roomNumber) => {
    setDeleteRoomId(roomNumber);
    setShowDeleteModal(true);
  };

  // Confirm deletion
  const handleDeleteConfirm = async () => {
    if (!deleteRoomId) return;
    try {
      await deleteRoom(deleteRoomId);
      toast.success("Room deleted successfully!");
      await loadRooms();
    } catch {
      toast.error("Failed to delete room");
    } finally {
      setShowDeleteModal(false);
      setDeleteRoomId(null);
    }
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteRoomId(null);
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="flex justify-between mb-4 items-center">
        <h1 className="text-2xl font-bold text-blue-900">Rooms</h1>
        <button
          onClick={() => setSelectedRoom({})}
          className="px-4 py-2 bg-blue-900 text-white rounded hover:bg-blue-800"
        >
          Add Room
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="ml-95 border border-gray-200">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-2">No</th>
              <th className="p-2">Room Number</th>
              <th className="p-2">Room Type</th>
              <th className="p-2">Price/Night</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center p-2">Loading...</td>
              </tr>
            ) : rooms.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-2">No rooms found</td>
              </tr>
            ) : (
              rooms.map((room, i) => (
                <tr key={room.id ?? i} className="border-t">
                  <td className="p-2">{i + 1}</td>
                  <td className="p-2">{room.roomNumber ?? room.number}</td>
                  <td className="p-2">{room.roomType ?? room.type}</td>
                  <td className="p-2">{room.pricePerNight ?? room.price_per_night}</td>
                  <td className="p-2">{room.status}</td>
                  <td className="p-2 flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteClick(room.number)}
                      className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Room Form Modal */}
      {selectedRoom && (
        <RoomForm
          initialData={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onSubmit={loadRooms}
        />
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmation
        show={showDeleteModal}
        message="Are you sure you want to delete this room?"
        onCancel={handleCancelDelete}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
