const TaskInput = ({ task, setTask, addTask }) => {
  return (
    <div className="flex gap-2 mb-5">
      <input
        type="text"
        placeholder="Escribe una tarea..."
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button
        onClick={addTask}
        className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"
      >
        Agregar Tarea
      </button>
    </div>
  );
};

export default TaskInput;