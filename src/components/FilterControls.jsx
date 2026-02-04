import React from "react";

export default function FilterControls({
  currentFilter,
  onChangeFilter,
  remainingCount,
  onClearCompleted,
  hasCompleted,
}) {
  return (
    <div className="controls">
      <div className="controls__left">
        <span className="remaining">{remainingCount} item{remainingCount !== 1 ? "s" : ""} left</span>
      </div>

      <div className="controls__center" role="tablist" aria-label="Filter tasks">
        <button
          className={`filter-btn ${currentFilter === "all" ? "active" : ""}`}
          onClick={() => onChangeFilter("all")}
          role="tab"
          aria-selected={currentFilter === "all"}
        >
          All
        </button>
        <button
          className={`filter-btn ${currentFilter === "active" ? "active" : ""}`}
          onClick={() => onChangeFilter("active")}
          role="tab"
          aria-selected={currentFilter === "active"}
        >
          Active
        </button>
        <button
          className={`filter-btn ${currentFilter === "completed" ? "active" : ""}`}
          onClick={() => onChangeFilter("completed")}
          role="tab"
          aria-selected={currentFilter === "completed"}
        >
          Completed
        </button>
      </div>

      <div className="controls__right">
        <button
          className="clear-btn"
          onClick={onClearCompleted}
          disabled={!hasCompleted}
          aria-disabled={!hasCompleted}
        >
          Clear completed
        </button>
      </div>
    </div>
  );
}