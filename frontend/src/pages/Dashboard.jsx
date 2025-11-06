// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../utils/api"; // ✅ use your axios instance
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // ✅ automatically attaches token from localStorage
        const res = await api.get("/api/user/user-details");
        setUserData(res.data.user);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-500">Loading dashboard...</p>
    );

  if (!userData)
    return (
      <p className="text-center mt-10 text-gray-600">No user data found.</p>
    );

  return (
    <div className="p-8 min-h-[80vh] bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        Welcome, {userData.name} 👋
      </h1>

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">Your Profile</h2>
        <p><strong>Name:</strong> {userData.name}</p>
        <p><strong>Email:</strong> {userData.email}</p>

        <hr className="my-4" />

        <div className="flex justify-center gap-4 mt-4">
          <Link
            to="/swappable-slots"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            View Slots
          </Link>
          <Link
            to="/swap-requests"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Swap Requests
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
