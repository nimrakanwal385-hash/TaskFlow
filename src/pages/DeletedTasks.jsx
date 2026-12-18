
import Header from "../components/Header";
import { RotateCcw, Trash2 } from "lucide-react";
import "../styles/Dashboard.css";

function DeletedTasks({ tasks, onRestore, onPermanentDelete }) {
  return (
    <div className="dashboard-container">
      <Header
        title="Deleted Tasks"
        subtitle="Manage your deleted tasks."
      />

      <div className="task-table-container">
        <div className="table-heading">
          <h2>Deleted Tasks ({tasks.length})</h2>
        </div>

        <div className="table-responsive">
          <table className="task-table">
            <thead>
              <tr>
                <th>Task Name</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-message">
                    No deleted tasks available.
                  </td>
                </tr>
              ) : (
                tasks.map(task => (
                  <tr key={task.id}>
                    <td>{task.title}</td>
                    <td>{task.dueDate}</td>
                    <td>{task.priority}</td>
                    <td>{task.status}</td>
                    <td>
                      <div className="table-actions">
                        <button onClick={() => onRestore(task.id)}>
                          <RotateCcw size={17} />
                        </button>
                        <button onClick={() => onPermanentDelete(task.id)}>
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DeletedTasks;
