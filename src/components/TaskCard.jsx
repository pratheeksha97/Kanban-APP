import { useContext } from "react";
import { useDraggable } from "@dnd-kit/core";
import { TaskContext } from "../context/TaskContext";

const TaskCard = ({ task }) => {
  const { setSelectedTask, deleteTask } = useContext(TaskContext);

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="task-card"
      onClick={() => setSelectedTask(task)}
    >
      <h3 className="font-bold">{task.title}</h3>
      <p className="text-sm text-gray-600">{task.description}</p>

      <div className="flex justify-between mt-2">
        <span className="text-xs">
          Priority: <b>{task.priority}</b>
        </span>

        {/* Quick delete */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteTask(task.id);
          }}
          className="text-red-500"
        >
          ❌
        </button>
      </div>
    </div>
  );
};

export default TaskCard;