import React, { useState, useEffect } from "react";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalLeads: 0,
    qualifiedLeads: 0,
    tasksDueToday: 0,
    completedTasks: 0,
  });

  const fetchDashboard = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/dashboard");
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Error fetching dashboard:", err);
      alert("Cannot fetch dashboard data. Check backend server.");
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Leads</h3>
          <p>{stats.totalLeads}</p>
        </div>

        <div style={cardStyle}>
          <h3>Qualified Leads</h3>
          <p>{stats.qualifiedLeads}</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <div style={cardStyle}>
          <h3>Tasks Due Today</h3>
          <p>{stats.tasksDueToday}</p>
        </div>

        <div style={cardStyle}>
          <h3>Completed Tasks</h3>
          <p>{stats.completedTasks}</p>
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  flex: 1,
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  textAlign: "center",
  backgroundColor: "#f9f9f9",
};

export default Dashboard;
