import React, { useState, useEffect } from "react";
import "../cssfiles/taskModal.css";

const TaskModal = ({
  show,
  onClose,
  task,
  leads = [],
  users = [],
  onSave,
}) => {
  const [title, setTitle] = useState("");
  const [lead, setLead] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");

  // ===============================
  // Populate form on edit / reset on add
  // ===============================
  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setLead(task.lead?._id || "");
      setAssignedTo(task.assignedTo?._id || "");
      setDueDate(task.dueDate ? task.dueDate.split("T")[0] : "");
      setStatus(task.status || "Pending");
    } else {
      setTitle("");
      setLead("");
      setAssignedTo("");
      setDueDate("");
      setStatus("Pending");
    }
  }, [task, show]);

  // ===============================
  // Submit
  // ===============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title,
      lead,
      assignedTo: assignedTo || null,
      dueDate,
      status,
    };

    try {
      const res = await fetch(
        task?._id
          ? `http://localhost:8000/api/tasks/${task._id}`
          : "http://localhost:8000/api/tasks",
        {
          method: task?._id ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to save task");
        return;
      }

      onSave?.(data);
      onClose?.();
    } catch (err) {
      console.error("Task save error:", err);
      alert("Server not responding");
    }
  };

  if (!show) return null;

  return (
    <div className="task-modal-overlay">
      <div className="task-modal-card">
        <h2>{task ? "Edit Task" : "Add Task"}</h2>

        <form onSubmit={handleSubmit} className="task-modal-form">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <select value={lead} onChange={(e) => setLead(e.target.value)} required>
            <option value="">Select Lead</option>
            {leads.map((l) => (
              <option key={l._id} value={l._id}>
                {l.name}
              </option>
            ))}
          </select>

          <select
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            required
          >
            <option value="">Assign To</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <div className="task-modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="save-btn">
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
