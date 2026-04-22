import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";


const AddTask = () => {
  const { addTask } = useContext(TaskContext);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("low");

  const handleAdd = () => {
    if (!title) return;

    addTask({
      title,
      description: desc,
      priority,
      status: "todo"
    });

    setTitle("");
    setDesc("");
    setPriority("low");
  };

  return (
    <div className="p-4 flex flex-col gap-2 md:flex-row">

      <input
        className="border p-2 flex-1"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="border p-2 flex-1"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <select
        className="border p-2"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button
        className="bg-blue-500 text-white px-4"
        onClick={handleAdd}
      >
        Add
      </button>

    </div>
  );
};

export default AddTask;