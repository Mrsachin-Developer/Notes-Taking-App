import React, { useEffect, useState } from "react";
import { Navigate, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login"; // make sure you have this
import Navbar from "./components/Navbar";
import Register from "./components/Register"; // make sure you have this
import axios from "axios";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setLoading(false); // ✅ stop loading if no token
          return;
        }

        const { data } = await axios.get("/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUser(data);
      } catch (error) {
        localStorage.removeItem("token");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="card-surface px-6 py-4 text-slate-200 text-sm">
          Loading...
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login setUser={setUser} />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/" /> : <Register setUser={setUser} />}
        />
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
      </Routes>
    </div>
  );
}
