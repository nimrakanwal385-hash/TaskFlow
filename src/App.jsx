
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddTask from "./pages/AddTask";
import MyTasks from "./pages/MyTasks";
import About from "./pages/About";
import Contact from "./pages/Contact";
import DeletedTasks from "./pages/DeletedTasks";

import "./styles/App.css";

const sampleTasks = [
  {
    id: 1,
    title: "Complete React Assignment",
    dueDate: "2026-12-20",
    priority: "High",
    status: "Pending",
    description: "Complete the TaskFlow project."
  },
  {
    id: 2,
    title: "Prepare Web Technologies",
    dueDate: "2026-12-22",
    priority: "Medium",
    status: "Pending",
    description: "Revise important lecture topics."
  },
  {
    id: 3,
    title: "Submit Management Assignment",
    dueDate: "2026-12-19",
    priority: "High",
    status: "Completed",
    description: "Finish and submit the assignment."
  },
  {
    id: 4,
    title: "Review Computer Architecture",
    dueDate: "2026-12-25",
    priority: "Low",
    status: "Pending",
    description: "Review class notes."
  },
  {
    id: 5,
    title: "Practice JavaScript",
    dueDate: "2026-12-23",
    priority: "Medium",
    status: "Completed",
    description: "Practice JavaScript fundamentals."
  }
];

function getInitialTasks() {
  try {
    const saved = localStorage.getItem("taskflow-tasks");

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Could not load saved tasks:", error);
  }

  return sampleTasks;
}

function AppLayout() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState(getInitialTasks);

  const [deletedTasks, setDeletedTasks] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("taskflow-deleted") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(
      "taskflow-deleted",
      JSON.stringify(deletedTasks)
    );
  }, [deletedTasks]);

  const handleSave = (task) => {
    setTasks((previous) => {
      const exists = previous.some(
        (item) => item.id === task.id
      );

      if (exists) {
        return previous.map((item) =>
          item.id === task.id ? task : item
        );
      }

      return [...previous, task];
    });

    navigate("/my-tasks");
  };

  const handleDelete = (id) => {
    const task = tasks.find((item) => item.id === id);

    if (!task) return;

    if (window.confirm("Move this task to Deleted Tasks?")) {
      setDeletedTasks((previous) => [...previous, task]);

      setTasks((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  const handleRestore = (id) => {
    const task = deletedTasks.find(
      (item) => item.id === id
    );

    if (!task) return;

    setTasks((previous) => [...previous, task]);

    setDeletedTasks((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const handlePermanentDelete = (id) => {
    if (window.confirm("Permanently delete this task?")) {
      setDeletedTasks((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  const handleEdit = (task) => {
    navigate(`/edit-task/${task.id}`);
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                deletedTasks={deletedTasks}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            }
          />

          <Route
            path="/add-task"
            element={
              <AddTask tasks={tasks} onSave={handleSave} />
            }
          />

          <Route
            path="/edit-task/:id"
            element={
              <AddTask tasks={tasks} onSave={handleSave} />
            }
          />

          <Route
            path="/my-tasks"
            element={
              <MyTasks
                tasks={tasks}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            }
          />

          <Route
            path="/deleted-tasks"
            element={
              <DeletedTasks
                tasks={deletedTasks}
                onRestore={handleRestore}
                onPermanentDelete={handlePermanentDelete}
              />
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
