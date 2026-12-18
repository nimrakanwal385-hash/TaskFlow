
import {
  ClipboardList,
  CheckCircle,
  Clock,
  AlertCircle,
  Trash2
} from "lucide-react";

function StatCard({ title, count, icon, color, background }) {
  const icons = {
    total: <ClipboardList size={23} />,
    completed: <CheckCircle size={23} />,
    pending: <Clock size={23} />,
    priority: <AlertCircle size={23} />,
    deleted: <Trash2 size={23} />
  };

  return (
    <div className="stat-card">
      <div>
        <p className="stat-title">{title}</p>
        <h2 className="stat-count">{count}</h2>
      </div>

      <div
        className="stat-icon"
        style={{ color: color, backgroundColor: background }}
      >
        {icons[icon]}
      </div>
    </div>
  );
}

export default StatCard;
