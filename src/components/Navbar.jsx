import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const active = (path) =>
    location.pathname === path ? "text-white bg-indigo-600" : "text-indigo-700";

  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold text-blue-900 border-b border-gray-600">
          HOTEL MANAGEMENT
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-2">
          <Link to="/" className={`px-3 py-2 rounded ${active("/")}`}>HOME</Link>
          <Link to="/rooms" className={`px-3 py-2 rounded ${active("/rooms")}`}>ROOMS</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-blue-900 border p-2 rounded"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Mobile Menu */}
        {open && (
          <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col md:hidden">
            <Link
              to="/"
              className={`px-4 py-2 border-b ${active("/")}`}
              onClick={() => setOpen(false)}
            >
              HOME
            </Link>
            <Link
              to="/rooms"
              className={`px-4 py-2 border-b ${active("/rooms")}`}
              onClick={() => setOpen(false)}
            >
              ROOMS
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
