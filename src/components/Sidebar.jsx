
import { useState, useEffect } from "react";
import {
  CheckCircle,
  LayoutDashboard,
  ListTodo,
  Trash2,
  Info,
  Mail,
  User,
  Sun,
  Moon
} from "lucide-react";

import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("taskflow-theme") === "dark"
  );

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem(
      "taskflow-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <CheckCircle size={25} />
        <h2>TaskFlow</h2>
      </div>

      <div className="sidebar-label">MAIN MENU</div>

      <nav className="sidebar-menu">

        <NavLink to="/" end className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        }>
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/my-tasks" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        }>
          <ListTodo size={19} />
          <span>My Tasks</span>
        </NavLink>

        <NavLink to="/deleted-tasks" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        }>
          <Trash2 size={19} />
          <span>Deleted Tasks</span>
        </NavLink>

        <NavLink to="/about" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        }>
          <Info size={19} />
          <span>About</span>
        </NavLink>

        <NavLink to="/contact" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        }>
          <Mail size={19} />
          <span>Contact</span>
        </NavLink>

      </nav>

      <div className="sidebar-bottom">

        <div className="theme-toggle">
          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
            title="Toggle theme"
          >
            {darkMode ? <Moon size={19} /> : <Sun size={19} />}
            <span>{darkMode ? "Dark Mode" : "Light Mode"}</span>
          </button>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">
            <User size={20} />
          </div>

          <div>
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
