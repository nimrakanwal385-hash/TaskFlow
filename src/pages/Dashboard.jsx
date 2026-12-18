
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus } from "lucide-react";

import Header from "../components/Header";
import StatCard from "../components/StatCard";
import TaskTable from "../components/TaskTable";
import "../styles/Dashboard.css";

function Dashboard({ tasks = [], deletedTasks = [], onEdit, onDelete }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const total = tasks.length;

  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const deleted = deletedTasks.length;

  const high = tasks.filter(
    (t) => t.priority === "High"
  ).length;

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-container">

      {/* SEARCH BAR */}
      <div className="dashboard-topbar">
        <div className="dashboard-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search your tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Header title="" subtitle="" />
      </div>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>
            Stay <span>Productive!</span>
          </h1>

          <p>Organize your tasks and achieve your goals.</p>

          <button
            className="hero-add-button"
            onClick={() => navigate("/add-task")}
          >
            <Plus size={17} />
            Add New Task
          </button>
        </div>

        <div className="hero-image">
          <img
            src="/taskflow-hero.png"
            alt="Productivity illustration"
          />
        </div>
      </section>

      {/* STATISTICS */}
      <div className="dashboard-stats">
        <StatCard
          title="Total Tasks"
          count={total}
          icon="total"
          color="#2563eb"
          background="#dbeafe"
        />

        <StatCard
          title="Completed Tasks"
          count={completed}
          icon="completed"
          color="#16a34a"
          background="#dcfce7"
        />

        <StatCard
          title="Deleted Tasks"
          count={deleted}
          icon="deleted"
          color="#dc2626"
          background="#fee2e2"
        />

        <StatCard
          title="High Priority"
          count={high}
          icon="priority"
          color="#d97706"
          background="#fef3c7"
        />
      </div>

      {/* TASK TABLE */}
      <section className="your-tasks-section">
        <div className="your-tasks-heading">
          <h2>Your Tasks</h2>

          <button onClick={() => navigate("/my-tasks")}>
            View All →
          </button>
        </div>

        <TaskTable
          tasks={filteredTasks}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </section>

    </div>
  );
}

export default Dashboard;
