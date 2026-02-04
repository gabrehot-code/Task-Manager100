import React from "react";
import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (!tasks.length) {
    return <p className="empty-state">No tasks — add one to get started.</p>;
  }

  return (
    <ul className="task-list" aria-live="polite">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() => onToggle(task.id)}
          onEdit={(newText) => onEdit(task.id, newText)}
          onDelete={() => onDelete(task.id)}
        />
      ))}
    </ul>
  );
}