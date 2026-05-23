const TaskItem = ({ task, index, deleteTask }) => {
    return (
        <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">{task}</span>
            <button
                className="bg-red-400 text-white font-bold py-2 px-4 rounded"
                onClick={() => deleteTask(index)}
            >
                Eliminar Tarea
            </button>
        </div>      
    )
}

export default TaskItem;