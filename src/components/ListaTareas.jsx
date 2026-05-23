import TaskItem from "./EliminarTarea.jsx";

const TaskList = ({ tasks, deleteTask }) => {
  return (
    <ul className="space-y-3">
      {tasks.map((task, index) => (
        <TaskItem
          key={index}
          task={task}
          index={index}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
};

export default TaskList;