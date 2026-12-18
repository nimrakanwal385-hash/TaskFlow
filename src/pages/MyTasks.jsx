
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import Header from "../components/Header";
import TaskTable from "../components/TaskTable";
import "../styles/Dashboard.css";

function MyTasks({ tasks, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const navigate = useNavigate();

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || task.status === status;

    const matchesPriority =
      priority === "All" || task.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="dashboard-container">
      <Header title="My Tasks" subtitle="View and manage all your tasks." />

      <div className="task-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <button className="save-button"
          onClick={() => navigate("/add-task")}>
          + Add Task
        </button>
      </div>

      <TaskTable
        tasks={filteredTasks}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
}

export default MyTasks;
