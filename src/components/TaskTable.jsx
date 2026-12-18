
import { Pencil, Trash2 } from "lucide-react";

function TaskTable({ tasks, onEdit, onDelete }) {
  return (
    <div className="task-table-container">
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
                  No tasks available. Add your first task!
                </td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>{task.dueDate}</td>

                  <td>
                    <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>

                  <td>
                    <span className={`status-badge ${task.status.toLowerCase()}`}>
                      {task.status}
                    </span>
                  </td>

                  <td>
                    <div className="table-actions">
                      <button
                        title="Edit Task"
                        onClick={() => onEdit(task)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete Task"
                        onClick={() => onDelete(task.id)}
                      >
                        <Trash2 size={16} />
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
  );
}

export default TaskTable;
