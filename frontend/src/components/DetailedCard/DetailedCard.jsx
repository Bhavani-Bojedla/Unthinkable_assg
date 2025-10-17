import React from "react";
import "./DetailedCard.css";

function DetailCard({ goalData }) {
  const { goal, time_type, total_time, tasks } = goalData;

  // Map time type to readable format
  const timeLabels = { D: "Days", H: "Hours", M: "Minutes", S: "Seconds" };
  const singulartimeLabels = { D: "Day", H: "Hour", M: "Minute", S: "Second" };

  // Function to map dependency IDs to their task names
  const getDependencyNames = (depends_on) => {
    if (!depends_on || depends_on.length === 0) return ["None"];
    return depends_on.map((id) => {
      const foundTask = tasks.find((t) => t.id === id);
      return foundTask ? foundTask.name : `Task ${id}`;
    });
  };

  return (
    <div className="goal-card">
      <div className="goal-header">
        <h2 className="goal-title">🎯 {goal}</h2>
        <p className="goal-time">
          Total Time: ⏱️ {total_time} {timeLabels[time_type] || "Units"}
        </p>
      </div>

      <div className="task-section">
        <h3 className="task-heading">🧩 Tasks</h3>
        {tasks && tasks.length > 0 ? (
          <div className="task-list">
            {tasks.map((task) => (
              <div key={task.id} className="task-item">
                <p><strong>📝 Name:</strong> {task.name}</p>
                <p><strong>⏳ Duration:</strong> {task.duration} {timeLabels[time_type]}</p>
                <p>
                  <strong>🔗 Depends on:</strong>{" "}
                  {getDependencyNames(task.depends_on).join(", ")}
                </p>
                <p><strong>📆 Start:</strong> {task.start}th {singulartimeLabels[time_type]}</p>
                <p><strong>🏁 End:</strong> {task.end}th {singulartimeLabels[time_type]}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-tasks">No tasks added yet 🚀</p>
        )}
      </div>
    </div>
  );
}

export default DetailCard;