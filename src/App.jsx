import { useState } from "react";

import Header from "./components/Header.jsx";
import TaskInput from "./components/CrearTarea.jsx";
import TaskList from "./components/ListaTareas.jsx";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <main className="min-h-screen bg-gray-300 flex items-center justify-center p-5">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-lg">

        <Header />

        <TaskInput
          task={task}
          setTask={setTask}
          addTask={addTask}
        />

        <TaskList
          tasks={tasks}
          deleteTask={deleteTask}
        />

      </div>
    </main>
  );
}

export default App;