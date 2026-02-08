import React, { useState, useEffect } from "react";
import TaskModal from "../add/TaskModal";
import "../cssfiles/task.css";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [leads, setLeads] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

 
  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/tasks");
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Fetch tasks error:", err);
    }
  };

  const fetchLeads = async () => {
    const res = await fetch("http://localhost:8000/api/leads");
    setLeads(await res.json());
  };

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:8000/api/users");
    setUsers(await res.json());
  };

  useEffect(() => {
    fetchTasks();
    fetchLeads();
    fetchUsers();
  }, []);

  
  const handleAdd = () => {
    setSelectedTask(null);
    setShowModal(true);
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    await fetch(`http://localhost:8000/api/tasks/${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  const handleDone = async (task) => {
    if (task.status === "Done") return;

    await fetch(`http://localhost:8000/api/tasks/${task._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Done" }),
    });

    fetchTasks();
  };

  const handleSave = () => {
    setShowModal(false);
    fetchTasks(); 
  };

  
  return (
    <div className="tasks-container">
      <div className="tasks-header">
        <h2>Tasks</h2>
        <button className="add-btn" onClick={handleAdd}>
          + Add Task
        </button>
      </div>

      <table className="tasks-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Lead</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <tr key={task._id}>
                <td>{task.title}</td>
                <td>{task.lead?.name || "N/A"}</td>
                <td>
                  {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>{task.status}</td>

                <td className="action-buttons">
                  <button
                    className="done-btn"
                    disabled={task.status === "Done"}
                    onClick={() => handleDone(task)}
                  >
                    Done
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="no-data">
                No Tasks Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <TaskModal
        show={showModal}
        onClose={() => setShowModal(false)}
        task={selectedTask}
        leads={leads}
        users={users}
        onSave={handleSave}
      />
    </div>
  );
};

export default Tasks;
