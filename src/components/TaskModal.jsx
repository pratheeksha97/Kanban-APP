import { useContext, useEffect, useState } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskModal = () => {
  const {
    selectedTask,
    setSelectedTask,
    updateTask,
    deleteTask,
  } = useContext(TaskContext);
  const [form, setForm] = useState(null);
  useEffect(() => {
    if (selectedTask) {
      setForm({ ...selectedTask });
    }
  }, [selectedTask]);

  if (!selectedTask || !form) return null;

  const handleChange = (field, value) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    updateTask(selectedTask.id, updated); // 🔥 instant sync
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white w-[420px] p-5 rounded shadow-lg">

        <h2 className="text-xl font-bold mb-3">
          Task Details
        </h2>


        <input
          className="border p-2 w-full mb-2"
          value={form.title}
          onChange={(e) =>
            handleChange("title", e.target.value)
          }
        />

        <textarea
          className="border p-2 w-full mb-2"
          value={form.description}
          onChange={(e) =>
            handleChange("description", e.target.value)
          }
        />

        <select
          className="border p-2 w-full mb-2"
          value={form.status}
          onChange={(e) =>
            handleChange("status", e.target.value)
          }
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          className="border p-2 w-full mb-4"
          value={form.priority}
          onChange={(e) =>
            handleChange("priority", e.target.value)
          }
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <div className="flex justify-between">

          <button
            onClick={() => setSelectedTask(null)}
            className="px-3 py-1"
          >
            Close
          </button>

          <button
            onClick={() => {
              deleteTask(selectedTask.id);
              setSelectedTask(null);
            }}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
};

export default TaskModal;