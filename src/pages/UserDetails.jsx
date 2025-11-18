import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`http://10.173.122.87:8080/api/students/${id}`)
      .then((res) => res.json())
      .then(setUser)
      .catch((err) => console.error("Error fetching user:", err));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container" style={{ marginTop: 30 }}>
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Skills:</strong> {user.skills}</p>
      <p><strong>College:</strong> {user.college}</p>
      <p>
        <strong>Company Name:</strong>{" "}
        {user.company?.name || user.company || "Not provided"}
      </p>
    </div>
  );
}
