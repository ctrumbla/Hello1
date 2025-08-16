import React, { useState, useEffect } from "react";
import TaskPage from "./TaskPage";

const initialTasks = [
  { id: 1, title: "Task 1", status: "unassigned", updates: [], requiredStatuses: [] },
  { id: 2, title: "Task 2", status: "assigned/in progress", updates: [], requiredStatuses: [] }
];

const Dashboard = ({ currentUser }) => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [selectedTaskId, setSelectedTaskId] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const selectTask = (id) => setSelectedTaskId(id);
  const selectedTask = tasks.find((t) => t.id === selectedTaskId);

  return (
    <div style={{ display: "flex", flexDirection: "row" }}>
      <div style={{ width: "300px", borderRight: "1px solid #ccc", padding: "1rem" }}>
        <h2>Tasks</h2>
        <ul>
          {tasks.map((task) => (
            <li key={task.id} style={{ marginBottom: "0.5rem" }}>
              <button onClick={() => selectTask(task.id)} style={{ width: "100%" }}>
                {task.title} ({task.status.charAt(0).toUpperCase() + task.status.slice(1)})
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ flex: 1, padding: "1rem" }}>
        {selectedTask ? <TaskPage task={selectedTask} currentUser={currentUser} key={selectedTask.id} /> : <div>Select a task to view details</div>}
      </div>
    </div>
  );
};

export default Dashboard;
