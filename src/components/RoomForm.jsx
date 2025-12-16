import React, { useEffect, useState } from "react";
import { addRoom, updateRoom } from "../api/api";
import { toast } from "react-toastify";

const defaultForm = {
  roomNumber: "",
  roomType: "",
  pricePerNight: "",
  status: "AVAILABLE",
};

export default function RoomForm({ initialData = null, onClose, onSubmit }) {
  const [form, setForm] = useState(defaultForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        roomNumber: initialData.roomNumber ?? initialData.number ?? "",
        roomType: initialData.roomType ?? initialData.type ?? "",
        pricePerNight: initialData.pricePerNight ?? initialData.price_per_night ?? "",
        status: (initialData.status ?? "AVAILABLE").toUpperCase(),
      });
    } else {
      setForm(defaultForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.roomNumber || !form.roomType || !form.pricePerNight) {
      toast.warning("Please fill all required fields");
      return;
    }

    const payload = {
      number: form.roomNumber,
      type: form.roomType,
      price_per_night: Number(form.pricePerNight),
      status: form.status,
    };

    try {
      setSubmitting(true);
      if (initialData?.id) {
        await updateRoom(initialData.id, payload);
        toast.success("Room updated successfully!");
      } else {
        await addRoom(payload);
        toast.success("Room added successfully!");
      }
      onSubmit?.();
      onClose?.();
    } catch {
      toast.error("Failed to save room");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}
    >
      <div className="bg-blue-50 rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="text-base sm:text-lg font-medium">
            {initialData?.id ? "Edit Room" : "Add Room"}
          </h3>
          <button onClick={() => onClose?.()} className="text-gray-600 hover:text-red-500 text-lg">
            ✖
          </button>
        </div>

        {/* Form */}
        <form className="p-4 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1">Room Number *</label>
            <input
              name="roomNumber"
              value={form.roomNumber}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 border-blue-900 text-blue-900 outline-none"
              placeholder="e.g. 101"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Room Type *</label>
            <input
              name="roomType"
              value={form.roomType}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 border-blue-900 text-blue-900 outline-none"
              placeholder="Deluxe, Single, Double"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Price / Night *</label>
            <input
              name="pricePerNight"
              type="number"
              value={form.pricePerNight}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 border-blue-900 text-blue-900 outline-none"
              placeholder="2000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 border-blue-900 text-blue-900 outline-none"
            >
              <option value="AVAILABLE">Available</option>
              <option value="BOOKED">Booked</option>
              <option value="CANCEL">Cancel</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => onClose?.()}
              className="w-full sm:w-auto px-4 py-2 rounded border"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-4 py-2 rounded bg-indigo-900 text-white"
              disabled={submitting}
            >
              {submitting ? "Saving..." : initialData?.id ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
