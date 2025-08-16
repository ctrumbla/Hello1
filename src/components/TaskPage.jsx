import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const statuses = [
  "unassigned","assigned/in progress","sr awaiting review","sr under review",
  "sr review complete","waiting on oem response","on hold","assigned to plant 6",
  "awaiting review","awaiting customer approval","under review","approved"
];

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const TaskPage = ({ task, currentUser }) => {
  const savedTask = JSON.parse(localStorage.getItem(`task-${task.id}`)) || task;
  const [currentStatus, setCurrentStatus] = useState(savedTask.status);
  const [updateHistory, setUpdateHistory] = useState(savedTask.updates || []);
  const [requiredStatuses, setRequiredStatuses] = useState(savedTask.requiredStatuses || []);

  const saveTask = (newStatus=currentStatus, newUpdates=updateHistory, newRequired=requiredStatuses) => {
    localStorage.setItem(`task-${task.id}`, JSON.stringify({
      ...task, status: newStatus, updates: newUpdates, requiredStatuses: newRequired
    }));
  };

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setCurrentStatus(newStatus);
    const newUpdate = { status: newStatus, user: currentUser, date: new Date().toLocaleString() };
    const newHistory = [newUpdate, ...updateHistory];
    setUpdateHistory(newHistory);
    saveTask(newStatus, newHistory, requiredStatuses);
  };

  const addRequiredStatus = (status) => {
    if (!requiredStatuses.includes(status)) {
      const newRequired = [...requiredStatuses, status];
      setRequiredStatuses(newRequired);
      saveTask(currentStatus, updateHistory, newRequired);
    }
  };

  const removeRequiredStatus = (index) => {
    const items = Array.from(requiredStatuses);
    items.splice(index, 1);
    setRequiredStatuses(items);
    saveTask(currentStatus, updateHistory, items);
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(requiredStatuses);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setRequiredStatuses(items);
    saveTask(currentStatus, updateHistory, items);
  };

  return (
    <div style={{ display: "flex", gap: "2rem", padding: "2rem" }}>
      <div style={{ flex: 1 }}>
        <h2>{task.title}</h2>
        <label>
          Current Status:
          <select value={currentStatus} onChange={handleStatusChange}>
            {statuses.map((s) => <option key={s} value={s}>{capitalize(s)}</option>)}
          </select>
        </label>

        <h3>Update History</h3>
        <ul>
          {updateHistory.map((update, idx) => (
            <li key={idx}>[{update.date}] {update.user} → {capitalize(update.status)}</li>
          ))}
        </ul>
      </div>

      <div style={{ flex: 1 }}>
        <h3>Required Statuses</h3>
        <div>
          <select onChange={(e) => { addRequiredStatus(e.target.value); e.target.selectedIndex = 0; }}>
            <option value="">-- Add Status --</option>
            {statuses.map((s) => <option key={s} value={s}>{capitalize(s)}</option>)}
          </select>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="requiredStatuses">
            {(provided) => (
              <ul {...provided.droppableProps} ref={provided.innerRef} style={{ listStyle:"none", padding:0, marginTop:"1rem" }}>
                {requiredStatuses.map((status, index) => (
                  <Draggable key={status} draggableId={status} index={index}>
                    {(provided) => (
                      <li ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}
                        style={{ display:"flex", justifyContent:"space-between", padding:"0.5rem", marginBottom:"0.5rem", backgroundColor:"#f0f0f0", borderRadius:"4px", ...provided.draggableProps.style }}>
                        <span>{capitalize(status)}</span>
                        <button onClick={() => removeRequiredStatus(index)}>Remove</button>
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
};

export default TaskPage;
