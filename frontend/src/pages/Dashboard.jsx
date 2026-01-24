import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchDashboardData = async () => {
    try {
      const res = await api.get("/users/profile");
      setUser(res.data);

      const taskRes = await api.get("/tasks");
      setTasks(taskRes.data);
    } catch (err) {
      setError("Failed to load dashboard");
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await api.post("/tasks", { title });
      setTitle("");
      fetchDashboardData();
    } catch (err) {
      setError("Failed to create task");
    }
  };

  const toggleTask = async (id) => {
    try {
      await api.put(`/tasks/${id}`);
      fetchDashboardData();
    } catch (err) {
      setError("Failed to update task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchDashboardData();
    } catch (err) {
      setError("Failed to delete task");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}

      {/* User Card */}
      {user ? (
        <div className="card user-card">
          <h3>User Profile</h3>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}

      {/* Create Task Card */}
      <div className="card">
        <h3>Create Task</h3>
        <form className="task-form" onSubmit={handleCreateTask}>
          <input
            type="text"
            placeholder="New task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>
      </div>

      {/* Task List Card */}
      <div className="card">
        <h3>Your Tasks</h3>

        {tasks.length === 0 ? (
          <p className="empty-text">No tasks found</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task._id} className="task-item">
                <span
                  className={task.completed ? "task-done" : "task-pending"}
                  onClick={() => toggleTask(task._id)}
                >
                  {task.completed ? "✅" : "⬜"} {task.title}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
