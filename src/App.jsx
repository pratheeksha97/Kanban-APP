import { DndContext } from "@dnd-kit/core";
import { useContext } from "react";
import "./App.css";

import AddTask from "./components/AddTask";
import Column from "./components/Column";
import { TaskContext } from "./context/TaskContext";
import TaskModal from "./components/TaskModal";

function App() {
  const { updateTask } = useContext(TaskContext);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    updateTask(Number(active.id), { status: over.id });
  };

  return (
    <div>
  
      <h1 className="header">Task Management App </h1>

      <AddTask />

      <DndContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5">

          <Column title="To Do" status="todo" />
          <Column title="In Progress" status="inprogress" />
          <Column title="Done" status="done" />

        </div>
      </DndContext>
      <TaskModal />
    </div>
  );
}

export default App;