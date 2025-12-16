import React from "react";

export default function Home() {
  return (
    <div className="text-black mt-10 p-4">
      <h1 className="text-2xl sm:text-3xl mb-4 text-center p-3">
        Welcome to the{" "}
        <b className="text-blue-900 border-b border-gray-600 font-bold">
          Luxury Hotel
        </b>{" "}
        Management System
      </h1>

      <p className="text-center mb-2 sm:text-lg">
        Effortlessly manage rooms, bookings, guests, staff, and services — all in one place.
      </p>
      <p className="text-center sm:text-lg">
        Use the{" "}
        <span className="text-blue-900 border-b border-gray-600 font-bold">
          ROOMS
        </span>{" "}
        link to view and manage rooms.
      </p>
    </div>
  );
}
