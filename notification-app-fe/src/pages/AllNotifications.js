import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await fetchNotifications();
      setNotifications(data);
    }

    loadData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Notifications</h1>

      {notifications.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px"
          }}
        >
          <h3>{item.type || item.Type}</h3>
          <p>{item.message || item.Message}</p>
        </div>
      ))}
    </div>
  );
}

export default AllNotifications;