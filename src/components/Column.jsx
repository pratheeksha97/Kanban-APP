import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";

const Column = ({ title, status }) => {
  const { tasks } = useContext(TaskContext);

  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  const filtered = tasks.filter(t => t.status === status);

  const colorClass =
    status === "todo"
      ? "todo"
      : status === "inprogress"
      ? "inprogress"
      : "done";

  return (
    <div
      ref={setNodeRef}
      className={`column ${colorClass} ${isOver ? "ring-2 ring-blue-400" : ""}`}
    >
      <h2 className="font-bold mb-3">{title}</h2>

      {filtered.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default Column;