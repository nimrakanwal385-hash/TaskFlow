
import { Bell, Search } from "lucide-react";
import "../styles/App.css";

function Header({ title, subtitle }) {
  return (
    <header className="main-header">

      <div className="header-text">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-actions">
        <button className="header-search">
          <Search size={19} />
        </button>

        <button className="notification-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-date">
          {new Date().toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric"
          })}
        </div>
      </div>

    </header>
  );
}

export default Header;
