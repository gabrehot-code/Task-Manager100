import React, { useEffect, useRef, useState } from "react";

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const inputRef = useRef(null);

  useEffect(() => {
    setEditText(task.text);
  }, [task.text]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      // If user clears the text, keep previous text (or we could delete)
      setEditText(task.text);
      setIsEditing(false);
      return;
    }
    if (trimmed !== task.text) onEdit(trimmed);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <label className="task-item__label">
        <input
          className="task-item__checkbox"
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          aria-label={`Mark ${task.text} ${task.completed ? "incomplete" : "complete"}`}
        />
        {!isEditing ? (
          <span
            className="task-item__text"
            onDoubleClick={() => setIsEditing(true)}
            title="Double-click to edit"
          >
            {task.text}
          </span>
        ) : (
          <input
            ref={inputRef}
            className="task-item__edit"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            aria-label="Edit task"
          />
        )}
      </label>

      <div className="task-item__actions">
        <button
          className="icon-btn icon-btn--edit"
          onClick={() => setIsEditing((s) => !s)}
          aria-label={isEditing ? "Cancel edit" : "Edit task"}
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>

        <button
          className="icon-btn icon-btn--delete"
          onClick={onDelete}
          aria-label="Delete task"
        >
          Delete
        </button>
      </div>
    </li>
  );
}