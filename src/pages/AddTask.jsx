
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import "../styles/Dashboard.css";

function AddTask({ tasks, onSave }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const existingTask = tasks.find(t => t.id === Number(id));

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    status: "Pending"
  });

  useEffect(() => {
    if (existingTask) {
      setForm(existingTask);
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    onSave({
      ...form,
      id: id ? Number(id) : Date.now()
    });

    navigate("/my-tasks");
  };

  return (
    <div className="dashboard-container">
      <Header
        title={id ? "Edit Task" : "Add New Task"}
        subtitle="Enter your task information below."
      />

      <form className="task-form" onSubmit={handleSubmit}>

        <label>Task Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter task title"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter task description"
          rows="4"
        />

        <label>Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          required
        />

        <label>Priority</label>
        <select name="priority" value={form.priority}
          onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Status</label>
        <select name="status" value={form.status}
          onChange={handleChange}>
          <option>Pending</option>
          <option>Completed</option>
        </select>

        <div className="form-buttons">
          <button type="submit" className="save-button">
            {id ? "Update Task" : "Add Task"}
          </button>

          <button type="button" className="cancel-button"
            onClick={() => navigate("/my-tasks")}>
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}

export default AddTask;
