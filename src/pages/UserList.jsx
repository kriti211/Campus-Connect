// src/pages/UserList.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUsers() {
      try {
        // Replace this with your actual backend URL when ready:
        const res = await fetch("http://10.173.122.87:8080/api/students/list");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  // Search logic (case-insensitive)
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container" style={{ marginTop: 30 }}>
      <h2 style={{ marginBottom: 15 }}>All Users</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="🔍 Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          maxWidth: "400px",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div
                key={user.id}
                className="card"
                style={{
                  padding: 12,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{user.name}</div>
                  <div style={{ color: "#666", fontSize: 14 }}>
                    {user.email}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  {/* View button */}
                  <Link
                    to={`/users/${user.id}`}
                    className="btn btn-primary"
                    style={{ textDecoration: "none" }}
                  >
                    View
                  </Link>

                  {/* Message button */}
                  <button
                    className="btn btn-secondary"
                    onClick={() => navigate(`/message/${user.id}`)}
                  >
                    Message
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: "gray" }}>No users found.</p>
          )}
        </div>
      )}
    </div>
  );
}
